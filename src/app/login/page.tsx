import type { Metadata } from "next";
import LoginForm from "./login-form";

export const metadata: Metadata = { title: "Acceso | Donatto" };

export default function LoginPage() {
  return <main className="auth-shell">
    <section className="auth-card">
      <div className="auth-brand"><span className="brand-mark">D</span><div><strong>DONATTO</strong><small>GESTIÓN DE FÁBRICA</small></div></div>
      <span className="eyebrow">ACCESO INTERNO</span>
      <h1>Ingresar al sistema</h1>
      <p>Acceso exclusivo para el equipo autorizado de Fábrica Donatto.</p>
      <LoginForm />
      <small className="auth-foot">Si todavía no tenés acceso, solicitá una invitación a administración.</small>
    </section>
  </main>;
}
