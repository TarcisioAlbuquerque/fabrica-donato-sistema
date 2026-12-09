"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (signInError) {
        setError("No se pudo iniciar sesión. Verificá tus datos o solicitá ayuda a administración.");
        setLoading(false);
        return;
      }
      window.location.assign("/");
    } catch {
      setError("No se pudo conectar con el sistema. Intentá nuevamente más tarde.");
      setLoading(false);
    }
  }

  return <form className="auth-form" onSubmit={handleSubmit}>
    <label htmlFor="email">Correo electrónico</label>
    <input id="email" type="email" autoComplete="username" required value={email} onChange={event => setEmail(event.target.value)} />
    <label htmlFor="password">Contraseña</label>
    <input id="password" type="password" autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} />
    {error && <p className="auth-error" role="alert">{error}</p>}
    <button type="submit" disabled={loading}>{loading ? "Ingresando…" : "Ingresar"}</button>
  </form>;
}
