import Link from "next/link";
import type { ReactNode } from "react";

type AuthCardProps = {
  title: string;
  error: string | null;
  footerText: string;
  footerLinkLabel: string;
  footerLinkHref: string;
  children: ReactNode;
};

export function AuthCard({ title, error, footerText, footerLinkLabel, footerLinkHref, children }: AuthCardProps) {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <section className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm ring-1 ring-stone-200">
        <p className="text-xs font-semibold uppercase tracking-widest text-red-700">Agencia de noticias</p>
        <h1 className="mt-1 mb-6 text-2xl font-bold">{title}</h1>
        {children}
        {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <p className="mt-6 text-sm text-stone-600">
          {footerText}{" "}
          <Link href={footerLinkHref} className="font-semibold text-red-700 hover:underline">
            {footerLinkLabel}
          </Link>
        </p>
      </section>
    </main>
  );
}

export function TextField({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="mb-4 block text-sm font-medium">
      {label}
      <input
        name={name}
        type={type}
        required
        className="mt-1 block w-full rounded-lg border border-stone-300 px-3 py-2 focus:border-red-700 focus:outline-none"
      />
    </label>
  );
}

export function SubmitButton({ label, pending }: { label: string; pending: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-lg bg-stone-900 py-2.5 font-semibold text-white hover:bg-stone-700 disabled:opacity-50"
    >
      {pending ? "Un momento…" : label}
    </button>
  );
}
