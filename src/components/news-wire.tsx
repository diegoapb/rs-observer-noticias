"use client";

import { useNews } from "@/storage/news-repository";
import { useNotifications } from "@/storage/notification-repository";
import { formatTime } from "./format-time";

export function NewsWire() {
  const news = useNews();
  const notifications = useNotifications();

  function channelsNotified(newsId: string): string[] {
    return notifications.filter((notification) => notification.newsId === newsId).map((notification) => notification.channelId);
  }

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
      <h2 className="font-semibold">Teletipo de la agencia</h2>
      <p className="mb-3 text-sm text-stone-500">Cada noticia publicada y los canales que la recibieron.</p>
      {news.length === 0 && <p className="text-sm text-stone-400">Esperando noticia…</p>}
      <ul className="space-y-3">
        {news.map((item) => (
          <li key={item.id} className="border-l-2 border-red-700 pl-3 text-sm">
            <p className="font-mono text-xs text-stone-500">
              {formatTime(item.publishedAt)} · {item.reporter}
            </p>
            <p>{item.headline}</p>
            <p className="mt-1 flex gap-1">
              {channelsNotified(item.id).map((channelId) => (
                <span key={channelId} className="rounded bg-stone-100 px-1.5 py-0.5 text-xs uppercase text-stone-600">
                  {channelId}
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
