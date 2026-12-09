import { createClient } from "@/lib/supabase/server";
import CustomerManager from "./customer-manager";

export const dynamic = "force-dynamic";

export default async function CustomersPage() {
  const supabase = await createClient();
  const [{ data: customers, error: customersError }, { data: addresses, error: addressesError }, { data: { user } }] = await Promise.all([
    supabase.from("customers").select("id,first_name,last_name,business_name,phone,locality,grisines_authorized,is_active,created_at").order("first_name"),
    supabase.from("customer_addresses").select("id,customer_id,label,address,locality,notes").order("created_at"),
    supabase.auth.getUser(),
  ]);
  const { data: profile } = user ? await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle() : { data: null };

  if (customersError || addressesError) {
    return <main className="inventory-page"><a href="/">← Volver al panel</a><h1>Clientes</h1><p className="inventory-error">No se pudieron cargar los clientes. Verificá los permisos de tu perfil.</p></main>;
  }

  return <main className="inventory-page">
    <header className="inventory-header"><div><a href="/">← Panel de gestión</a><span className="eyebrow">GESTIÓN COMERCIAL</span><h1>Clientes</h1><p>Contactos, direcciones y autorización individual de grisines.</p></div><span className="inventory-role">{profile?.role === "admin" ? "Administración" : profile?.role === "sales" ? "Ventas" : "Consulta"}</span></header>
    <CustomerManager customers={customers ?? []} addresses={addresses ?? []} isAdmin={profile?.role === "admin"} canManage={["admin","sales"].includes(profile?.role ?? "")} />
  </main>;
}
