-- Donatto · recepción, confirmación y asignación administrativa de reservas.
-- La confirmación comercial no reserva automáticamente: Administración asigna reservas (D-053).

alter table public.order_items
  add constraint order_items_positive_quantity check (boxes > 0 or loose_packages > 0),
  add constraint order_items_one_product_per_order unique (order_id, product_id);

alter table public.orders
  add constraint orders_fulfillment_address_check
  check ((fulfillment = 'delivery' and address_id is not null) or (fulfillment = 'pickup' and address_id is null));

create table public.order_item_reservations (
  id uuid primary key default gen_random_uuid(),
  order_item_id uuid not null unique references public.order_items(id),
  reserved_packages integer not null default 0 check (reserved_packages >= 0),
  updated_at timestamptz not null default now()
);
alter table public.order_item_reservations enable row level security;

create policy order_item_reservations_staff_read on public.order_item_reservations
for select to authenticated
using (public.has_any_role(array['admin','sales','preparation','distribution']));

create or replace function public.create_internal_order(
  p_customer_id uuid,
  p_fulfillment public.fulfillment_type,
  p_address_id uuid,
  p_requested_date date,
  p_customer_note text,
  p_items jsonb
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role text;
  v_grisines_authorized boolean;
  v_order_id uuid;
  v_item jsonb;
  v_product_id uuid;
  v_boxes integer;
  v_loose integer;
  v_units_per_box integer;
  v_line public.product_line;
begin
  v_role := public.current_app_role();
  if coalesce(v_role,'') not in ('admin','sales') then
    raise exception 'Solo Administración/Ventas puede registrar pedidos.' using errcode = '42501';
  end if;

  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'El pedido debe contener al menos un producto.';
  end if;
  if jsonb_array_length(p_items) > 50 then
    raise exception 'El pedido supera el máximo permitido de 50 renglones.';
  end if;

  select c.grisines_authorized into v_grisines_authorized
  from public.customers c
  where c.id = p_customer_id and c.is_active = true
  for share;
  if not found then raise exception 'Cliente inexistente o inactivo.'; end if;

  if p_fulfillment = 'delivery' then
    if p_address_id is null or not exists (
      select 1 from public.customer_addresses a
      where a.id = p_address_id and a.customer_id = p_customer_id
    ) then
      raise exception 'La dirección no pertenece al cliente.';
    end if;
  elsif p_address_id is not null then
    raise exception 'La modalidad de retiro no debe incluir dirección de entrega.';
  end if;

  insert into public.orders(customer_id,status,fulfillment,address_id,requested_date,customer_note)
  values (p_customer_id,'received',p_fulfillment,p_address_id,p_requested_date,p_customer_note)
  returning id into v_order_id;

  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_product_id := (v_item ->> 'product_id')::uuid;
    v_boxes := coalesce((v_item ->> 'boxes')::integer,0);
    v_loose := coalesce((v_item ->> 'loose_packages')::integer,0);

    if v_boxes < 0 or v_loose < 0 or (v_boxes = 0 and v_loose = 0) then
      raise exception 'La cantidad de cajas y unidades debe ser válida.';
    end if;

    if exists (select 1 from public.order_items oi where oi.order_id = v_order_id and oi.product_id = v_product_id) then
      raise exception 'No repita un producto en el pedido; consolide sus cantidades.';
    end if;

    select p.units_per_box,p.line into v_units_per_box,v_line
    from public.products p
    where p.id = v_product_id and p.is_active = true
    for share;
    if not found then raise exception 'Producto inexistente o inactivo.'; end if;

    if v_line = 'grisines' and not v_grisines_authorized then
      raise exception 'El cliente no está autorizado para comprar grisines.' using errcode = '42501';
    end if;

    insert into public.order_items(order_id,product_id,boxes,units_per_box_snapshot,loose_packages)
    values (v_order_id,v_product_id,v_boxes,v_units_per_box,v_loose);
  end loop;

  insert into public.order_events(order_id,from_status,to_status,description,actor_id)
  values (v_order_id,null,'received','Pedido registrado por el equipo de Donatto.',auth.uid());

  return v_order_id;
end;
$$;

revoke all on function public.create_internal_order(uuid, public.fulfillment_type, uuid, date, text, jsonb) from public, anon;
grant execute on function public.create_internal_order(uuid, public.fulfillment_type, uuid, date, text, jsonb) to authenticated;

create or replace function public.confirm_internal_order(p_order_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role text;
  v_order public.orders%rowtype;
  v_grisines_authorized boolean;
begin
  v_role := public.current_app_role();
  if coalesce(v_role,'') not in ('admin','sales') then
    raise exception 'Solo Administración/Ventas puede confirmar pedidos.' using errcode = '42501';
  end if;

  select * into v_order from public.orders where id = p_order_id for update;
  if not found then raise exception 'Pedido inexistente.'; end if;
  if v_order.status not in ('received','review') then
    raise exception 'El pedido ya no está en un estado confirmable.';
  end if;
  if not exists (select 1 from public.order_items oi where oi.order_id = p_order_id) then
    raise exception 'No se puede confirmar un pedido sin productos.';
  end if;

  select c.grisines_authorized into v_grisines_authorized
  from public.customers c
  where c.id = v_order.customer_id and c.is_active = true
  for share;
  if not found then raise exception 'El cliente está inactivo.'; end if;

  if not v_grisines_authorized and exists (
    select 1 from public.order_items oi
    join public.products p on p.id = oi.product_id
    where oi.order_id = p_order_id and p.line = 'grisines'
  ) then
    raise exception 'La autorización de grisines del cliente ya no está vigente.' using errcode = '42501';
  end if;

  update public.orders
  set status = 'confirmed',
      confirmed_date = coalesce(confirmed_date,current_date),
      version = version + 1,
      updated_at = now()
  where id = p_order_id;

  insert into public.order_events(order_id,from_status,to_status,description,actor_id)
  values (p_order_id,v_order.status,'confirmed','Pedido confirmado comercialmente. La asignación de reservas queda a cargo de Administración.',auth.uid());
end;
$$;

revoke all on function public.confirm_internal_order(uuid) from public, anon;
grant execute on function public.confirm_internal_order(uuid) to authenticated;

create or replace function public.set_order_reservations(
  p_order_id uuid,
  p_allocations jsonb
)
returns public.order_status
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role text;
  v_order public.orders%rowtype;
  v_item jsonb;
  v_order_item_id uuid;
  v_desired integer;
  v_current integer;
  v_delta integer;
  v_product_id uuid;
  v_total integer;
  v_old_status public.order_status;
  v_new_status public.order_status;
begin
  v_role := public.current_app_role();
  if coalesce(v_role,'') <> 'admin' then
    raise exception 'Solo Administración puede asignar o reasignar reservas.' using errcode = '42501';
  end if;

  if p_allocations is null or jsonb_typeof(p_allocations) <> 'array' then
    raise exception 'Debe enviar la asignación completa de reservas.';
  end if;

  select * into v_order from public.orders where id = p_order_id for update;
  if not found then raise exception 'Pedido inexistente.'; end if;
  if v_order.status not in ('confirmed','waiting_production') then
    raise exception 'Solo se pueden asignar reservas a pedidos confirmados o en espera de producción.';
  end if;

  if jsonb_array_length(p_allocations) <> (select count(*) from public.order_items oi where oi.order_id = p_order_id) then
    raise exception 'Debe indicar una asignación para cada producto del pedido.';
  end if;

  if (select count(distinct x.order_item_id) from jsonb_to_recordset(p_allocations) as x(order_item_id uuid, reserved_packages integer))
     <> jsonb_array_length(p_allocations) then
    raise exception 'Hay productos repetidos en la asignación.';
  end if;

  v_old_status := v_order.status;

  for v_item in select value from jsonb_array_elements(p_allocations)
  loop
    v_order_item_id := (v_item ->> 'order_item_id')::uuid;
    v_desired := coalesce((v_item ->> 'reserved_packages')::integer,0);
    if v_desired < 0 then raise exception 'La reserva no puede ser negativa.'; end if;

    select oi.product_id,oi.total_packages
    into v_product_id,v_total
    from public.order_items oi
    where oi.id = v_order_item_id and oi.order_id = p_order_id
    for update;
    if not found then raise exception 'La asignación contiene un producto que no pertenece al pedido.'; end if;
    if v_desired > v_total then raise exception 'La reserva supera la cantidad solicitada.'; end if;

    insert into public.order_item_reservations(order_item_id,reserved_packages)
    values (v_order_item_id,0)
    on conflict (order_item_id) do nothing;

    select r.reserved_packages into v_current
    from public.order_item_reservations r
    where r.order_item_id = v_order_item_id
    for update;

    v_delta := v_desired - v_current;
    if v_delta > 0 then
      perform public.record_inventory_movement(
        v_product_id,'reservation',0,0,0,v_delta,
        'Reserva del pedido ' || v_order.order_number::text,
        'order',p_order_id,'Asignación de reserva autorizada por Administración.'
      );
    elsif v_delta < 0 then
      perform public.record_inventory_movement(
        v_product_id,'reservation_release',0,0,0,v_delta,
        'Reasignación del pedido ' || v_order.order_number::text,
        'order',p_order_id,'Liberación de reserva autorizada por Administración.'
      );
    end if;

    update public.order_item_reservations
    set reserved_packages = v_desired, updated_at = now()
    where order_item_id = v_order_item_id;
  end loop;

  if exists (
    select 1 from public.order_items oi
    left join public.order_item_reservations r on r.order_item_id = oi.id
    where oi.order_id = p_order_id and coalesce(r.reserved_packages,0) < oi.total_packages
  ) then
    v_new_status := 'waiting_production';
  else
    v_new_status := 'confirmed';
  end if;

  if v_new_status <> v_old_status then
    update public.orders
    set status = v_new_status, version = version + 1, updated_at = now()
    where id = p_order_id;
    insert into public.order_events(order_id,from_status,to_status,description,actor_id)
    values (p_order_id,v_old_status,v_new_status,
      case when v_new_status = 'waiting_production'
        then 'Reservas parciales asignadas; el faltante queda pendiente de producción.'
        else 'Todos los productos del pedido quedaron reservados.'
      end,
      auth.uid());
  end if;

  return v_new_status;
end;
$$;

revoke all on function public.set_order_reservations(uuid, jsonb) from public, anon;
grant execute on function public.set_order_reservations(uuid, jsonb) to authenticated;

create trigger audit_order_item_reservations
after insert or update or delete on public.order_item_reservations
for each row execute function public.capture_row_audit();

revoke insert, update, delete on public.order_item_reservations from authenticated;
revoke insert, update, delete on public.orders from authenticated;
revoke insert, update, delete on public.order_items from authenticated;
revoke insert, update, delete on public.order_events from authenticated;
