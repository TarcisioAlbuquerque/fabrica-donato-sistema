-- Donatto · campos administrativos de clientes protegidos.
-- Ventas puede gestionar datos comerciales, pero no conceder grisines, desactivar clientes
-- ni vincular cuentas de autenticación.
create or replace function public.enforce_customer_admin_fields()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role text;
begin
  v_role := public.current_app_role();

  if tg_op = 'INSERT' then
    if (new.grisines_authorized or not new.is_active or new.auth_user_id is not null)
       and coalesce(v_role,'') <> 'admin' then
      raise exception 'Solo Administración puede modificar permisos, estado o vinculación de cuenta del cliente.' using errcode = '42501';
    end if;
  elsif (
    new.grisines_authorized is distinct from old.grisines_authorized
    or new.is_active is distinct from old.is_active
    or (new.auth_user_id is distinct from old.auth_user_id and new.auth_user_id is not null)
  ) and coalesce(v_role,'') <> 'admin' then
    raise exception 'Solo Administración puede modificar permisos, estado o vinculación de cuenta del cliente.' using errcode = '42501';
  end if;

  return new;
end;
$$;

revoke all on function public.enforce_customer_admin_fields() from public, anon, authenticated;

create trigger customers_admin_fields_guard
before insert or update on public.customers
for each row execute function public.enforce_customer_admin_fields();
