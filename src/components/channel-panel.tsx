"use client";

import type { ChannelId, Notification } from "@/domain/notification";
import { toggleSubscription } from "@/newsroom/newsroom-service";
import { useNotifications } from "@/storage/notification-repository";
import { useSubscriptions } from "@/storage/subscription-repository";
import { formatTime } from "./format-time";

type ChannelStyle = {
  title: string;
  panel: string;
  item: string;
  muted: string;
};

const CHANNEL_STYLES: Record<ChannelId, ChannelStyle> = {
  web: {
    title: "Página web",
    panel: "bg-white text-stone-900 ring-stone-200",
    item: "border-b border-stone-200 pb-3 font-serif text-lg leading-snug",
    muted: "text-stone-500",
  },
  tv: {
    title: "Canal de TV",
    panel: "bg-stone-900 text-white ring-stone-900",
    item: "rounded bg-red-700 px-3 py-2 text-sm font-bold tracking-wide",
    muted: "text-stone-400",
  },
  app: {
    title: "App móvil",
    panel: "bg-sky-50 text-stone-900 ring-sky-200",
    item: "rounded-2xl bg-white px-4 py-3 text-sm shadow-sm",
    muted: "text-stone-500",
  },
};

export function ChannelPanel({ channelId }: { channelId: ChannelId }) {
  const style = CHANNEL_STYLES[channelId];
  const isSubscribed = useSubscriptions().includes(channelId);
  const notifications = useNotifications().filter((notification) => notification.channelId === channelId);

  return (
    <section className={`flex min-h-96 flex-col rounded-2xl p-5 shadow-sm ring-1 ${style.panel}`}>
      <header className="mb-4 flex items-center justify-between gap-2">
        <h2 className="font-semibold">{style.title}</h2>
        <button
          onClick={() => toggleSubscription(channelId)}
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            isSubscribed ? "bg-emerald-600 text-white" : "bg-stone-300 text-stone-700"
          }`}
        >
          {isSubscribed ? "Suscrito" : "Sin suscripción"}
        </button>
      </header>
      {notifications.length === 0 && <p className={`text-sm ${style.muted}`}>Sin notificaciones.</p>}
      <ul className="space-y-3">
        {notifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} style={style} />
        ))}
      </ul>
    </section>
  );
}

function NotificationItem({ notification, style }: { notification: Notification; style: ChannelStyle }) {
  return (
    <li className={style.item}>
      <p>{notification.text}</p>
      <p className={`mt-1 font-mono text-xs font-normal ${style.muted}`}>{formatTime(notification.receivedAt)}</p>
    </li>
  );
}
