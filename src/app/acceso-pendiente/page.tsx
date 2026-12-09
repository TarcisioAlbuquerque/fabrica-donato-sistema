export default function PendingAccessPage() {
  return <main className="auth-shell">
    <section className="auth-card">
      <div className="auth-brand"><span className="brand-mark">D</span><div><strong>DONATTO</strong><small>GESTIÓN DE FÁBRICA</small></div></div>
      <span className="eyebrow">CUENTA PENDIENTE</span>
      <h1>Acceso todavía no habilitado</h1>
      <p>Tu cuenta existe, pero todavía no tiene un perfil operativo activo. Contactá a administración para verificar y habilitar tus permisos.</p>
      <a className="auth-link" href="/login">Volver al acceso</a>
    </section>
  </main>;
}
