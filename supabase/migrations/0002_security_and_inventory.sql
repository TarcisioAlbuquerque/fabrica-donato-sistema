-- Donatto · seguridad de acceso y operaciones transaccionales de inventario
-- Esta migración no crea usuarios ni concede roles automáticamente.
-- El primer administrador debe provisionarse manualmente desde un entorno Supabase confiable.

-- Roles internos explícitos. "pending" no concede acceso operativo.
alter table public.profiles
  alter column role set default 'pending';
alter table public.profiles
  add constraint profiles_role_allowed
  check (role in ('pending','admin','sales','inventory','production','preparation','distribution'));

create or replace function public.current_app_role()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select p.role
  from public.profiles p
  where p.id = (select auth.uid())
    and p.is_active = true
  limit 1
$$;

create or replace function public.has_any_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.current_app_role() = any(allowed_roles), false)
$$;

revoke all on function public.current_app_role() from public, anon;
revoke all on function public.has_any_role(text[]) from public, anon;
grant execute on function public.current_app_role() to authenticated;
grant execute on function public.has_any_role(text[]) to authenticated;

-- El saldo reservado es distinto del saldo físico.
alter table public.inventory_movements
  add column reserved_delta integer not null default 0;

-- Un movimiento es un registro contable: no se permite editarlo ni borrarlo.
create or replace function public.reject_ledger_mutation()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  raise exception 'Los registros de movimientos y auditoría son inmutables; registre una corrección.';
end;
$$;

create trigger inventory_movements_immutable
before update or delete on public.inventory_movements
for each row execute function public.reject_ledger_mutation();

create trigger audit_log_immutable
before update or delete on public.audit_log
for each row execute function public.reject_ledger_mutation();

-- Actualiza saldo y libro de movimientos en una única transacción.
-- La fila del producto queda bloqueada para evitar carreras entre operadores.
create or replace function public.record_inventory_movement(
  p_product_id uuid,
  p_movement_type public.inventory_movement_type,
  p_packages_delta integer,
  p_boxes_delta integer,
  p_loose_delta integer,
  p_reserved_delta integer,
  p_reason text,
  p_reference_type text default null,
  p_reference_id uuid default null,
  p_notes text default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role text;
  v_units_per_box integer;
  v_on_hand integer;
  v_reserved integer;
  v_movement_id uuid;
begin
  v_role := public.current_app_role();
  if v_role is null or v_role = 'pending' then
    raise exception 'Acceso no autorizado.' using errcode = '42501';
  end if;

  if length(trim(coalesce(p_reason, ''))) < 3 then
    raise exception 'Debe indicar un motivo válido.';
  end if;

  if p_movement_type in ('opening_balance','count_adjustment','correction')
     and v_role not in ('admin','inventory') then
    raise exception 'El rol no puede realizar ajustes de inventario.' using errcode = '42501';
  elsif p_movement_type = 'production_in'
     and v_role not in ('admin','production') then
    raise exception 'El rol no puede registrar ingresos de producción.' using errcode = '42501';
  elsif p_movement_type in ('reservation','reservation_release')
     and v_role not in ('admin','sales','preparation','inventory') then
    raise exception 'El rol no puede gestionar reservas.' using errcode = '42501';
  elsif p_movement_type in ('physical_exit','return_in','discard','box_opening')
     and v_role not in ('admin','inventory','preparation','distribution') then
    raise exception 'El rol no puede realizar este movimiento.' using errcode = '42501';
  end if;

  select units_per_box into v_units_per_box
  from public.products
  where id = p_product_id and is_active = true;
  if not found then
    raise exception 'Producto inexistente o inactivo.';
  end if;

  if p_packages_delta <> (p_boxes_delta * v_units_per_box + p_loose_delta) then
    raise exception 'El movimiento no cuadra con cajas y paquetes sueltos.';
  end if;

  if p_movement_type = 'count_adjustment' and p_packages_delta = 0 then
    raise exception 'El ajuste de conteo debe modificar el total de paquetes; use apertura de caja para convertir presentación.';
  end if;

  if p_movement_type = 'opening_balance' then
    if p_packages_delta < 0 or p_boxes_delta < 0 or p_loose_delta < 0 or p_reserved_delta <> 0 then
      raise exception 'El saldo inicial debe ser positivo y no reservado.';
    end if;
    if exists (select 1 from public.inventory_movements m where m.product_id = p_product_id and m.movement_type = 'opening_balance') then
      raise exception 'El saldo inicial ya fue registrado para este producto.';
    end if;
  end if;
  if p_movement_type = 'physical_exit' and p_reserved_delta < p_packages_delta then
    raise exception 'No se puede liberar más reserva que unidades retiradas.';
  end if;

  if p_movement_type = 'reservation' and (p_packages_delta <> 0 or p_boxes_delta <> 0 or p_loose_delta <> 0 or p_reserved_delta <= 0) then
    raise exception 'Reserva inválida.';
  elsif p_movement_type = 'reservation_release' and (p_packages_delta <> 0 or p_boxes_delta <> 0 or p_loose_delta <> 0 or p_reserved_delta >= 0) then
    raise exception 'Liberación de reserva inválida.';
  elsif p_movement_type = 'box_opening' and not (p_boxes_delta = -1 and p_loose_delta = v_units_per_box and p_packages_delta = 0 and p_reserved_delta = 0) then
    raise exception 'La apertura debe convertir una caja en paquetes sueltos sin alterar el total.';
  elsif p_movement_type = 'production_in' and (p_packages_delta <= 0 or p_boxes_delta < 0 or p_loose_delta < 0 or p_reserved_delta <> 0) then
    raise exception 'El ingreso de producción debe ser positivo.';
  elsif p_movement_type = 'physical_exit' and (p_packages_delta >= 0 or p_boxes_delta > 0 or p_loose_delta > 0 or p_reserved_delta > 0) then
    raise exception 'La salida física debe reducir existencias.';
  elsif p_movement_type in ('return_in') and (p_packages_delta <= 0 or p_boxes_delta < 0 or p_loose_delta < 0 or p_reserved_delta <> 0) then
    raise exception 'La devolución reintegrable debe sumar existencias.';
  elsif p_movement_type = 'discard' and (p_packages_delta >= 0 or p_boxes_delta > 0 or p_loose_delta > 0 or p_reserved_delta <> 0) then
    raise exception 'El descarte debe reducir existencias.';
  end if;

  insert into public.inventory_balances(product_id)
  values (p_product_id)
  on conflict (product_id) do nothing;

  select
    (b.closed_boxes * v_units_per_box + b.loose_packages),
    b.reserved_packages
  into v_on_hand, v_reserved
  from public.inventory_balances b
  where b.product_id = p_product_id
  for update;

  if v_on_hand + p_packages_delta < 0 then
    raise exception 'Existencia física insuficiente.';
  end if;
  if v_reserved + p_reserved_delta < 0 then
    raise exception 'La reserva no puede quedar negativa.';
  end if;
  if v_reserved + p_reserved_delta > v_on_hand + p_packages_delta then
    raise exception 'Las reservas no pueden superar la existencia física.';
  end if;

  update public.inventory_balances
  set closed_boxes = closed_boxes + p_boxes_delta,
      loose_packages = loose_packages + p_loose_delta,
      reserved_packages = reserved_packages + p_reserved_delta,
      updated_at = now()
  where product_id = p_product_id;

  insert into public.inventory_movements(
    product_id, movement_type, packages_delta, boxes_delta, loose_delta,
    reserved_delta, reference_type, reference_id, reason, notes, actor_id
  ) values (
    p_product_id, p_movement_type, p_packages_delta, p_boxes_delta, p_loose_delta,
    p_reserved_delta, p_reference_type, p_reference_id, trim(p_reason), p_notes, auth.uid()
  ) returning id into v_movement_id;

  return v_movement_id;
end;
$$;

revoke all on function public.record_inventory_movement(uuid, public.inventory_movement_type, integer, integer, integer, integer, text, text, uuid, text) from public, anon;
grant execute on function public.record_inventory_movement(uuid, public.inventory_movement_type, integer, integer, integer, integer, text, text, uuid, text) to authenticated;

-- RLS: por defecto, los clientes finales no tienen acceso a las tablas internas.
-- Las políticas de cliente se incorporarán junto con OTP y el portal, no antes.
create policy profiles_read_self_or_admin on public.profiles
for select to authenticated
using (id = (select auth.uid()) or public.has_any_role(array['admin']));

create policy profiles_admin_update on public.profiles
for update to authenticated
using (public.has_any_role(array['admin']))
with check (public.has_any_role(array['admin']));

create policy products_staff_read on public.products
for select to authenticated
using (public.has_any_role(array['admin','sales','inventory','production','preparation','distribution']));
create policy products_admin_insert on public.products
for insert to authenticated with check (public.has_any_role(array['admin']));
create policy products_admin_write on public.products
for update to authenticated
using (public.has_any_role(array['admin']))
with check (public.has_any_role(array['admin']));

create policy customers_staff_read on public.customers
for select to authenticated using (public.has_any_role(array['admin','sales','preparation','distribution']));
create policy customers_staff_insert on public.customers
for insert to authenticated with check (public.has_any_role(array['admin','sales']));
create policy customers_staff_update on public.customers
for update to authenticated using (public.has_any_role(array['admin','sales'])) with check (public.has_any_role(array['admin','sales']));

create policy addresses_staff_read on public.customer_addresses
for select to authenticated using (public.has_any_role(array['admin','sales','preparation','distribution']));
create policy addresses_staff_insert on public.customer_addresses
for insert to authenticated with check (public.has_any_role(array['admin','sales']));
create policy addresses_staff_update on public.customer_addresses
for update to authenticated using (public.has_any_role(array['admin','sales'])) with check (public.has_any_role(array['admin','sales']));

create policy inventory_balances_staff_read on public.inventory_balances
for select to authenticated
using (public.has_any_role(array['admin','sales','inventory','production','preparation','distribution']));

create policy inventory_movements_staff_read on public.inventory_movements
for select to authenticated
using (public.has_any_role(array['admin','inventory','production','preparation','distribution']));

create policy orders_staff_read on public.orders
for select to authenticated using (public.has_any_role(array['admin','sales','preparation','distribution']));
create policy orders_staff_insert on public.orders
for insert to authenticated with check (public.has_any_role(array['admin','sales']));
create policy orders_staff_update on public.orders
for update to authenticated using (public.has_any_role(array['admin','sales','preparation','distribution'])) with check (public.has_any_role(array['admin','sales','preparation','distribution']));

create policy order_items_staff_read on public.order_items
for select to authenticated using (public.has_any_role(array['admin','sales','preparation','distribution']));
create policy order_items_staff_insert on public.order_items
for insert to authenticated with check (public.has_any_role(array['admin','sales']));
create policy order_items_staff_update on public.order_items
for update to authenticated using (public.has_any_role(array['admin','sales'])) with check (public.has_any_role(array['admin','sales']));

create policy order_events_staff_read on public.order_events
for select to authenticated
using (public.has_any_role(array['admin','sales','preparation','distribution']));

create policy order_events_staff_insert on public.order_events
for insert to authenticated
with check (public.has_any_role(array['admin','sales','preparation','distribution']) and actor_id = (select auth.uid()));

create policy production_days_staff_read on public.production_days
for select to authenticated
using (public.has_any_role(array['admin','production','inventory']));

create policy production_days_staff_insert on public.production_days
for insert to authenticated with check (public.has_any_role(array['admin','production']));
create policy production_days_staff_write on public.production_days
for update to authenticated
using (public.has_any_role(array['admin','production']))
with check (public.has_any_role(array['admin','production']));

create policy production_items_staff_read on public.production_items
for select to authenticated
using (public.has_any_role(array['admin','production','inventory']));

create policy production_items_staff_insert on public.production_items
for insert to authenticated with check (public.has_any_role(array['admin','production']));
create policy production_items_staff_write on public.production_items
for update to authenticated
using (public.has_any_role(array['admin','production']))
with check (public.has_any_role(array['admin','production']));

create policy raw_materials_staff_read on public.raw_materials
for select to authenticated
using (public.has_any_role(array['admin','inventory','production']));

create policy raw_materials_staff_insert on public.raw_materials
for insert to authenticated with check (public.has_any_role(array['admin','inventory']));
create policy raw_materials_staff_write on public.raw_materials
for update to authenticated
using (public.has_any_role(array['admin','inventory']))
with check (public.has_any_role(array['admin','inventory']));

create policy recipes_staff_read on public.recipes
for select to authenticated
using (public.has_any_role(array['admin','production','inventory']));

create policy recipes_admin_insert on public.recipes
for insert to authenticated with check (public.has_any_role(array['admin']));
create policy recipes_admin_write on public.recipes
for update to authenticated
using (public.has_any_role(array['admin']))
with check (public.has_any_role(array['admin']));

create policy recipe_items_staff_read on public.recipe_items
for select to authenticated
using (public.has_any_role(array['admin','production','inventory']));

create policy recipe_items_admin_insert on public.recipe_items
for insert to authenticated with check (public.has_any_role(array['admin']));
create policy recipe_items_admin_write on public.recipe_items
for update to authenticated
using (public.has_any_role(array['admin']))
with check (public.has_any_role(array['admin']));

create policy audit_log_admin_read on public.audit_log
for select to authenticated
using (public.has_any_role(array['admin']));

-- Los roles authenticated no reciben permisos de escritura directa sobre el libro mayor.
revoke insert, update, delete on public.inventory_movements from authenticated;
revoke insert, update, delete on public.inventory_balances from authenticated;
revoke insert, update, delete on public.audit_log from authenticated;
