import { createClient } from "@/lib/supabase/server";
import OrderManager from "./order-manager";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const supabase = await createClient();
  const [ordersResult,customersResult,addressesResult,productsResult,userResult] = await Promise.all([
    supabase.from("orders").select("id,order_number,customer_id,status,fulfillment,requested_date,confirmed_date,created_at").order("created_at",{ascending:false}).limit(100),
    supabase.from("customers").select("id,first_name,last_name,business_name,grisines_authorized,is_active").order("first_name"),
    supabase.from("customer_addresses").select("id,customer_id,label,address,locality").order("created_at"),
    supabase.from("products").select("id,line,flavor,package_weight_g,units_per_box,is_active").order("line").order("flavor"),
    supabase.auth.getUser(),
  ]);
  const user=userResult.data.user;
  const {data:profile}=user?await supabase.from("profiles").select("role").eq("id",user.id).maybeSingle():{data:null};
  const orderIds=(ordersResult.data??[]).map(order=>order.id);
  const orderItemsResult=orderIds.length?await supabase.from("order_items").select("id,order_id,product_id,boxes,units_per_box_snapshot,loose_packages,total_packages").in("order_id",orderIds):{data:[],error:null};
  const itemIds=(orderItemsResult.data??[]).map(item=>item.id);
  const reservationsResult=itemIds.length?await supabase.from("order_item_reservations").select("order_item_id,reserved_packages").in("order_item_id",itemIds):{data:[],error:null};
  if(ordersResult.error||customersResult.error||addressesResult.error||productsResult.error||orderItemsResult.error||reservationsResult.error){
    return <main className="inventory-page"><a href="/">← Volver al panel</a><h1>Pedidos</h1><p className="inventory-error">No se pudieron cargar los pedidos. Verificá los permisos de tu perfil.</p></main>;
  }
  return <main className="inventory-page">
    <header className="inventory-header"><div><a href="/">← Panel de gestión</a><span className="eyebrow">GESTIÓN COMERCIAL Y OPERATIVA</span><h1>Pedidos</h1><p>Recepción y confirmación de pedidos de clientes.</p></div><span className="inventory-role">{profile?.role==="admin"?"Administración":profile?.role==="sales"?"Ventas":"Consulta"}</span></header>
    <OrderManager orders={ordersResult.data??[]} customers={customersResult.data??[]} addresses={addressesResult.data??[]} products={productsResult.data??[]} orderItems={orderItemsResult.data??[]} reservations={reservationsResult.data??[]} canCreate={["admin","sales"].includes(profile?.role??"")} isAdmin={profile?.role==="admin"} />
  </main>;
}
