-- Ejecutar después de aplicar 0001 a 0006 en un proyecto Supabase de prueba.
-- Verificaciones estructurales; no reemplaza pruebas funcionales con usuarios por rol.
do $$
declare
  t text;
  tables text[] := array[
    'profiles','products','customers','customer_addresses','inventory_balances',
    'inventory_movements','orders','order_items','order_events','production_days',
    'production_items','raw_materials','recipes','recipe_items','audit_log','order_item_reservations'
  ];
begin
  foreach t in array tables loop
    if not exists (
      select 1 from pg_class c
      join pg_namespace n on n.oid = c.relnamespace
      where n.nspname = 'public' and c.relname = t and c.relrowsecurity
    ) then
      raise exception 'RLS no está habilitado en public.%', t;
    end if;
  end loop;

  if to_regprocedure('public.record_inventory_movement(uuid,public.inventory_movement_type,integer,integer,integer,integer,text,text,uuid,text)') is null then
    raise exception 'Falta la función transaccional de inventario.';
  end if;

  if not exists (select 1 from pg_trigger where tgname = 'inventory_movements_immutable' and not tgisinternal) then
    raise exception 'Falta el trigger de inmutabilidad de movimientos.';
  end if;

  if not exists (select 1 from pg_trigger where tgname = 'audit_orders' and not tgisinternal) then
    raise exception 'Falta la auditoría automática de pedidos.';
  end if;

  if not exists (select 1 from pg_trigger where tgname = 'customers_admin_fields_guard' and not tgisinternal) then
    raise exception 'Falta la protección de autorización de grisines.';
  end if;

  if to_regprocedure('public.create_internal_order(uuid,public.fulfillment_type,uuid,date,text,jsonb)') is null
     or to_regprocedure('public.confirm_internal_order(uuid)') is null
     or to_regprocedure('public.set_order_reservations(uuid,jsonb)') is null
     or to_regprocedure('public.cancel_internal_order(uuid)') is null then
    raise exception 'Faltan funciones transaccionales de pedidos.';
  end if;

  if (select count(*) from pg_policies where schemaname = 'public') < 20 then
    raise exception 'No se encontraron todas las políticas RLS esperadas.';
  end if;

  if exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename in ('profiles','customers','customer_addresses','orders','order_items',
                        'inventory_balances','inventory_movements','audit_log','order_item_reservations')
      and cmd = 'DELETE'
  ) then
    raise exception 'Una tabla operativa sensible permite borrado directo.';
  end if;
end;
$$;

select 'OK: RLS, funciones, inmutabilidad y triggers de auditoría presentes' as resultado;
