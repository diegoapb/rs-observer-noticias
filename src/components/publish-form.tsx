"use client";

import { publishNews } from "@/newsroom/newsroom-service";

export function PublishForm({ reporterName }: { reporterName: string }) {
  function publish(form: FormData) {
    publishNews(reporterName, String(form.get("headline")));
  }

  return (
    <form action={publish} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
      <h2 className="font-semibold">Publicar noticia</h2>
      <p className="mb-3 text-sm text-stone-500">La agencia avisará a todos los canales suscritos.</p>
      <textarea
        name="headline"
        required
        rows={3}
        placeholder="La bolsa ha caído"
        className="block w-full resize-none rounded-lg border border-stone-300 p-3 focus:border-red-700 focus:outline-none"
      />
      <button type="submit" className="mt-3 w-full rounded-lg bg-red-700 py-2.5 font-semibold text-white hover:bg-red-800">
        Publicar como {reporterName}
      </button>
    </form>
  );
}
