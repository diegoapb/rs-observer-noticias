"use client";

import { use } from "react";
import { browser } from "react-dom";
import { logout, useCurrentUser } from "@/auth/auth-service";
import { clearNewsroom } from "@/newsroom/newsroom-service";
import { ChannelPanel } from "./channel-panel";
import { NewsWire } from "./news-wire";
import { PublishForm } from "./publish-form";
import { useRedirect } from "./use-redirect";

export function Newsroom() {
  use(browser("La redacción lee los datos guardados en el navegador."));
  const reporter = useCurrentUser();
  useRedirect(reporter === undefined, "/login");

  if (!reporter) {
    return null;
  }

  return (
    <div className="mx-auto max-w-7xl p-4 md:p-8">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-red-700">Agencia de noticias</p>
          <h1 className="text-2xl font-bold">Redacción</h1>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <span>
            Sesión de <strong>{reporter.name}</strong>
          </span>
          <button onClick={clearNewsroom} className="rounded-lg px-3 py-1.5 ring-1 ring-stone-300 hover:bg-white">
            Vaciar noticias
          </button>
          <button onClick={logout} className="rounded-lg bg-stone-900 px-3 py-1.5 text-white hover:bg-stone-700">
            Salir
          </button>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
        <div className="space-y-6">
          <PublishForm reporterName={reporter.name} />
          <NewsWire />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <ChannelPanel channelId="web" />
          <ChannelPanel channelId="tv" />
          <ChannelPanel channelId="app" />
        </div>
      </div>
    </div>
  );
}
