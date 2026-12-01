export type ChannelId = "web" | "tv" | "app";

export type Notification = {
  id: string;
  channelId: ChannelId;
  newsId: string;
  text: string;
  receivedAt: string;
};

export type NotificationSink = (notification: Notification) => void;

export function createNotification(channelId: ChannelId, newsId: string, text: string): Notification {
  return {
    id: crypto.randomUUID(),
    channelId,
    newsId,
    text,
    receivedAt: new Date().toISOString(),
  };
}
