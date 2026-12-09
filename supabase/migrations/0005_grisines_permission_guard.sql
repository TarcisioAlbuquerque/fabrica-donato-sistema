-- Donatto · autorización de grisines reservada a Administración.
-- Ventas puede crear/editar datos comerciales, pero no conceder ni retirar este permiso.
create or replace function public.enforce_grisines_permission_admin()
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
    if new.grisines_authorized and coalesce(v_role,'') <> 'admin' then
      raise exception 'Solo Administración puede autorizar grisines a un cliente.' using errcode = '42501';
    end if;
  elsif new.grisines_authorized is distinct from old.grisines_authorized
        and coalesce(v_role,'') <> 'admin' then
    raise exception 'Solo Administración puede modificar la autorización de grisines.' using errcode = '42501';
  end if;

  return new;
end;
$$;

revoke all on function public.enforce_grisines_permission_admin() from public, anon, authenticated;

create trigger customers_grisines_permission_admin
before insert or update of grisines_authorized on public.customers
for each row execute function public.enforce_grisines_permission_admin();
