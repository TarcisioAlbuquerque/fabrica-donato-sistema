-- Donatto · cancelación administrativa con liberación atómica de reservas.
-- Si el pedido ya salió de fábrica, se bloquea la cancelación hasta registrar retorno y evaluación física.

create or replace function public.cancel_internal_order(p_order_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_role text;
  v_order public.orders%rowtype;
  v_reservation record;
begin
  v_role := public.current_app_role();
  if coalesce(v_role,'') <> 'admin' then
    raise exception 'Solo Administración puede cancelar pedidos.' using errcode = '42501';
  end if;

  select * into v_order
  from public.orders
  where id = p_order_id
  for update;
  if not found then raise exception 'Pedido inexistente.'; end if;

  if v_order.status in ('pending_delivery','partially_delivered') then
    raise exception 'El pedido salió de fábrica. Primero debe regresar físicamente y pasar por evaluación administrativa.';
  end if;
  if v_order.status in ('delivered','cancelled') then
    raise exception 'El pedido ya está cerrado y no puede cancelarse nuevamente.';
  end if;

  for v_reservation in
    select r.order_item_id,r.reserved_packages,oi.product_id
    from public.order_item_reservations r
    join public.order_items oi on oi.id = r.order_item_id
    where oi.order_id = p_order_id and r.reserved_packages > 0
    order by oi.product_id
    for update of r
  loop
    perform public.record_inventory_movement(
      v_reservation.product_id,
      'reservation_release',
      0,0,0,-v_reservation.reserved_packages,
      'Cancelación del pedido ' || v_order.order_number::text,
      'order',p_order_id,
      'Liberación de reserva por cancelación administrativa.'
    );

    update public.order_item_reservations
    set reserved_packages = 0, updated_at = now()
    where order_item_id = v_reservation.order_item_id;
  end loop;

  update public.orders
  set status = 'cancelled', version = version + 1, updated_at = now()
  where id = p_order_id;

  insert into public.order_events(order_id,from_status,to_status,description,actor_id)
  values (p_order_id,v_order.status,'cancelled',
    'Pedido cancelado por Administración. Las reservas fueron liberadas; no se modificó el stock físico.',
    auth.uid());
end;
$$;

revoke all on function public.cancel_internal_order(uuid) from public, anon;
grant execute on function public.cancel_internal_order(uuid) to authenticated;
