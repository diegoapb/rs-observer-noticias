"use client";

import { use, useActionState } from "react";
import { browser } from "react-dom";
import { register, useCurrentUser } from "@/auth/auth-service";
import { AuthCard, SubmitButton, TextField } from "./auth-card";
import { useRedirect } from "./use-redirect";

async function submitRegistration(_previousError: string | null, form: FormData): Promise<string | null> {
  const result = await register(String(form.get("name")), String(form.get("email")), String(form.get("password")));
  return "error" in result ? result.error : null;
}

export function RegisterForm() {
  use(browser("Los reporteros se guardan en el navegador."));
  const currentUser = useCurrentUser();
  const [error, action, pending] = useActionState(submitRegistration, null);
  useRedirect(currentUser !== undefined, "/newsroom");

  return (
    <AuthCard
      title="Crear cuenta de reportero"
      error={error}
      footerText="¿Ya tienes cuenta?"
      footerLinkLabel="Inicia sesión"
      footerLinkHref="/login"
    >
      <form action={action}>
        <TextField label="Nombre" name="name" />
        <TextField label="Correo" name="email" type="email" />
        <TextField label="Contraseña (mínimo 8 caracteres)" name="password" type="password" />
        <SubmitButton label="Registrarme" pending={pending} />
      </form>
    </AuthCard>
  );
}
