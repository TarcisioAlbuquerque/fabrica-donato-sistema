import { createClient } from "@/lib/supabase/server";
import InventoryTable from "./inventory-table";

export const dynamic = "force-dynamic";

export default async function InventoryPage() {
  const supabase = await createClient();
  const [{ data: products, error: productsError }, { data: balances, error: balancesError }, { data: { user } }] = await Promise.all([
    supabase.from("products").select("id,line,flavor,package_weight_g,units_per_box,is_active").eq("is_active", true).order("line").order("flavor"),
    supabase.from("inventory_balances").select("product_id,closed_boxes,loose_packages,reserved_packages,updated_at"),
    supabase.auth.getUser(),
  ]);

  const { data: profile } = user
    ? await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle()
    : { data: null };

  if (productsError || balancesError) {
    return <main className="inventory-page"><a href="/">← Volver al panel</a><h1>Inventario</h1><p className="inventory-error">No se pudieron cargar los datos. Verificá los permisos y la conexión con Supabase.</p></main>;
  }

  return <main className="inventory-page">
    <header className="inventory-header">
      <div><a href="/">← Panel de gestión</a><span className="eyebrow">CONTROL DE PRODUCTOS TERMINADOS</span><h1>Inventario</h1><p>Existencias físicas en cajas cerradas y paquetes sueltos.</p></div>
      <span className="inventory-role">{profile?.role === "admin" ? "Administración" : profile?.role === "inventory" ? "Inventario" : "Consulta"}</span>
    </header>
    <InventoryTable products={products ?? []} balances={balances ?? []} canAdjust={["admin","inventory"].includes(profile?.role ?? "")} />
    <p className="inventory-footnote">La ausencia de un registro de saldo significa que todavía no se realizó el conteo inicial; no se interpreta como stock cero.</p>
  </main>;
}
