-- Donatto · auditoría automática de cambios operativos
-- Los eventos se generan en la misma transacción que el cambio original.
create or replace function public.capture_row_audit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_old jsonb;
  v_new jsonb;
  v_id uuid;
  v_action text;
begin
  if tg_op = 'INSERT' then
    v_action := 'insert';
    v_new := to_jsonb(new);
    v_id := (v_new ->> 'id')::uuid;
  elsif tg_op = 'UPDATE' then
    v_action := 'update';
    v_old := to_jsonb(old);
    v_new := to_jsonb(new);
    v_id := coalesce((v_new ->> 'id')::uuid, (v_old ->> 'id')::uuid);
  else
    v_action := 'delete';
    v_old := to_jsonb(old);
    v_id := (v_old ->> 'id')::uuid;
  end if;

  -- Evitar duplicar datos personales en el historial general.
  if tg_table_name = 'profiles' then
    v_old := v_old - array['full_name'];
    v_new := v_new - array['full_name'];
  elsif tg_table_name = 'customers' then
    v_old := v_old - array['first_name','last_name','business_name','phone','locality'];
    v_new := v_new - array['first_name','last_name','business_name','phone','locality'];
  elsif tg_table_name = 'customer_addresses' then
    v_old := v_old - array['label','address','locality','notes'];
    v_new := v_new - array['label','address','locality','notes'];
  end if;

  insert into public.audit_log(actor_id, entity_type, entity_id, action, before_data, after_data)
  values (auth.uid(), tg_table_name, v_id, v_action, v_old, v_new);

  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;

revoke all on function public.capture_row_audit() from public, anon, authenticated;

create trigger audit_profiles after insert or update or delete on public.profiles
for each row execute function public.capture_row_audit();
create trigger audit_products after insert or update or delete on public.products
for each row execute function public.capture_row_audit();
create trigger audit_customers after insert or update or delete on public.customers
for each row execute function public.capture_row_audit();
create trigger audit_customer_addresses after insert or update or delete on public.customer_addresses
for each row execute function public.capture_row_audit();
create trigger audit_orders after insert or update or delete on public.orders
for each row execute function public.capture_row_audit();
create trigger audit_order_items after insert or update or delete on public.order_items
for each row execute function public.capture_row_audit();
create trigger audit_production_days after insert or update or delete on public.production_days
for each row execute function public.capture_row_audit();
create trigger audit_production_items after insert or update or delete on public.production_items
for each row execute function public.capture_row_audit();
create trigger audit_raw_materials after insert or update or delete on public.raw_materials
for each row execute function public.capture_row_audit();
create trigger audit_recipes after insert or update or delete on public.recipes
for each row execute function public.capture_row_audit();
create trigger audit_recipe_items after insert or update or delete on public.recipe_items
for each row execute function public.capture_row_audit();
create trigger audit_inventory_movements after insert on public.inventory_movements
for each row execute function public.capture_row_audit();

-- Ningún cliente autenticado puede escribir directamente el historial.
revoke insert, update, delete on public.audit_log from authenticated;
