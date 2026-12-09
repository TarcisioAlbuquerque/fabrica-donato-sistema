import { Activity, ClipboardList, Factory, Package, Truck, AlertTriangle, ArrowUpRight, Clock3, Users } from "lucide-react";
import LogoutButton from "@/components/logout-button";
import { createClient } from "@/lib/supabase/server";

const modules = [
  { title: "Pedidos", detail: "Recepción, revisión y confirmación", icon: ClipboardList, status: "Módulo base" },
  { title: "Producción", detail: "Planificación y cierre de jornada", icon: Factory, status: "Módulo base" },
  { title: "Inventario", detail: "Productos terminados y materias primas", icon: Package, status: "Módulo base" },
  { title: "Distribución", detail: "Pedidos listos, rutas y entregas", icon: Truck, status: "Módulo base" },
];

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = user ? await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle() : { data: null };
  const role = profile?.role ?? "pending";
  const canSeeOrders = ["admin","sales","preparation","distribution"].includes(role);
  const canSeeCustomers = ["admin","sales","preparation","distribution"].includes(role);
  const canSeeProduction = ["admin","production","inventory"].includes(role);
  const canSeeDistribution = ["admin","distribution"].includes(role);
  return <main className="shell">
    <aside className="sidebar"><div className="brand"><span className="brand-mark">D</span><div><strong>DONATTO</strong><small>GESTIÓN DE FÁBRICA</small></div></div><div className="side-label">OPERACIÓN</div><nav><a className="active" href="#inicio"><Activity size={17}/> Resumen</a>{canSeeOrders && <a href="/pedidos"><ClipboardList size={17}/> Pedidos</a>}{canSeeCustomers && <a href="/clientes"><Users size={17}/> Clientes</a>}{canSeeProduction && <a href="#produccion"><Factory size={17}/> Producción</a>}<a href="/inventario"><Package size={17}/> Inventario</a>{canSeeDistribution && <a href="#distribucion"><Truck size={17}/> Distribución</a>}</nav><div className="sidebar-foot"><span className="online-dot"/> Entorno de trabajo<br/><small>Configuración inicial</small></div></aside>
    <section className="main" id="inicio"><header className="topbar"><div><span className="eyebrow">SISTEMA OPERATIVO</span><h1>Panel de gestión</h1></div><div className="top-meta"><span className="env-pill">FASE DE IMPLEMENTACIÓN</span><div className="avatar">D</div><LogoutButton /></div></header>
      <section className="welcome"><div><span className="eyebrow light">FÁBRICA DONATTO</span><h2>La operación, en un solo lugar.</h2><p>Gestión conectada de pedidos, producción, inventario y distribución.</p></div><div className="welcome-icon"><Factory size={46} strokeWidth={1.2}/></div></section>
      <div className="section-heading"><div><span className="eyebrow">CENTRO DE OPERACIONES</span><h3>Áreas de trabajo</h3></div><span className="muted">Módulos del sistema</span></div>
      <div className="module-grid">{modules.map(({title,detail,icon:Icon,status})=><article className="module-card" key={title}><div className="module-top"><span className="module-icon"><Icon size={20}/></span><ArrowUpRight size={17} className="arrow"/></div><h4>{title}</h4><p>{detail}</p><div className="module-bottom"><span className="status-dot"/>{status}</div></article>)}</div>
      <section className="lower-grid"><article className="panel"><div className="panel-head"><div><span className="eyebrow">PRÓXIMO PASO</span><h3>Preparar el entorno</h3></div><Clock3 size={19}/></div><p className="panel-copy">La estructura inicial está creada. Para habilitar operaciones reales hay que conectar la base de datos, aplicar el esquema y cargar los saldos físicos iniciales.</p><ol className="steps"><li><span>01</span> Configurar Supabase y variables de entorno</li><li><span>02</span> Aplicar la migración de base de datos</li><li><span>03</span> Crear usuarios y permisos operativos</li><li><span>04</span> Cargar inventario físico inicial</li></ol></article><article className="notice-panel"><div className="notice-icon"><AlertTriangle size={20}/></div><span className="eyebrow">CONTROL DE INTEGRIDAD</span><h3>Sin datos ficticios</h3><p>El sistema no inventa existencias, rendimientos ni confirmaciones. El stock solo cambia mediante movimientos físicos registrados.</p><div className="notice-rule">Producción estimada ≠ inventario real</div></article></section>
      <footer>DONATTO · SISTEMA INTERNO DE GESTIÓN <span>INTERFAZ EN ESPAÑOL</span></footer>
    </section>
  </main>;
}
