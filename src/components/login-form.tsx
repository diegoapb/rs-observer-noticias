"use client";

import { use, useActionState } from "react";
import { browser } from "react-dom";
import { login, loginAsDemoReporter, useCurrentUser } from "@/auth/auth-service";
import { DEMO_REPORTERS } from "@/storage/user-repository";
import { AuthCard, SubmitButton, TextField } from "./auth-card";
import { useRedirect } from "./use-redirect";

async function submitLogin(_previousError: string | null, form: FormData): Promise<string | null> {
  const result = await login(String(form.get("email")), String(form.get("password")));
  return "error" in result ? result.error : null;
}

export function LoginForm() {
  use(browser("La sesión se guarda en el navegador."));
  const currentUser = useCurrentUser();
  const [error, action, pending] = useActionState(submitLogin, null);
  useRedirect(currentUser !== undefined, "/newsroom");

  return (
    <AuthCard
      title="Iniciar sesión"
      error={error}
      footerText="¿Eres nuevo?"
      footerLinkLabel="Crea tu cuenta de reportero"
      footerLinkHref="/register"
    >
      <form action={action}>
        <TextField label="Correo" name="email" type="email" />
        <TextField label="Contraseña" name="password" type="password" />
        <SubmitButton label="Entrar" pending={pending} />
      </form>
      <div className="mt-6 border-t border-stone-200 pt-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-stone-500">Entrar como</p>
        <div className="grid grid-cols-2 gap-2">
          {DEMO_REPORTERS.map((reporter) => (
            <button
              key={reporter.email}
              type="button"
              onClick={() => loginAsDemoReporter(reporter.email)}
              className="rounded-lg px-3 py-2 text-sm font-medium ring-1 ring-stone-300 hover:bg-stone-100"
            >
              {reporter.name}
            </button>
          ))}
        </div>
      </div>
    </AuthCard>
  );
}
