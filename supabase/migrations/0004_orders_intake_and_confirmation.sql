-- Donatto · recepción y confirmación transaccional de pedidos internos
-- El cliente web aún no está habilitado; este flujo es para personal autorizado.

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
  v_item record;
  v_grisines_authorized boolean;
begin
  v_role := public.current_app_role();
  if v_role not in ('admin','sales') then
    raise exception 'Solo Administración/Ventas puede confirmar pedidos.' using errcode = '42501';
  end if;

  select * into v_order
  from public.orders
  where id = p_order_id
  for update;
  if not found then raise exception 'Pedido inexistente.'; end if;
  if v_order.status not in ('received','review') then
    raise exception 'El pedido ya no está en un estado confirmable.';
  end if;

  select c.grisines_authorized into v_grisines_authorized
  from public.customers c
  where c.id = v_order.customer_id and c.is_active = true
  for share;
  if not found then raise exception 'El cliente está inactivo.'; end if;

  if not exists (select 1 from public.order_items oi where oi.order_id = p_order_id) then
    raise exception 'No se puede confirmar un pedido sin productos.';
  end if;

  for v_item in
    select oi.product_id,oi.total_packages,p.line,p.is_active
    from public.order_items oi
    join public.products p on p.id = oi.product_id
    where oi.order_id = p_order_id
    order by oi.product_id
  loop
    if not v_item.is_active then raise exception 'El pedido contiene un producto inactivo.'; end if;
    if v_item.line = 'grisines' and not v_grisines_authorized then
      raise exception 'La autorización de grisines del cliente ya no está vigente.' using errcode = '42501';
    end if;

    perform public.record_inventory_movement(
      v_item.product_id,
      'reservation',
      0,0,0,v_item.total_packages,
      'Reserva del pedido ' || v_order.order_number::text,
      'order',p_order_id,
      'Reserva creada al confirmar el pedido.'
    );
  end loop;

  update public.orders
  set status = 'confirmed',
      confirmed_date = coalesce(confirmed_date,current_date),
      version = version + 1,
      updated_at = now()
  where id = p_order_id;

  insert into public.order_events(order_id,from_status,to_status,description,actor_id)
  values (p_order_id,v_order.status,'confirmed','Pedido confirmado y stock reservado.',auth.uid());
end;
$$;

revoke all on function public.confirm_internal_order(uuid) from public, anon;
grant execute on function public.confirm_internal_order(uuid) to authenticated;

-- Los pedidos solo pueden crearse/confirmarse por RPC: evita saltar validaciones,
-- equivalencias de caja, autorización de grisines y reservas atómicas.
revoke insert, update, delete on public.orders from authenticated;
revoke insert, update, delete on public.order_items from authenticated;
revoke insert, update, delete on public.order_events from authenticated;
