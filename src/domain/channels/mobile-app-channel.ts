import type { News } from "../news";
import type { NewsObserver } from "../news-observer";
import { createNotification, type NotificationSink } from "../notification";

export class MobileAppChannel implements NewsObserver {
  readonly channelId = "app";

  constructor(private readonly deliver: NotificationSink) {}

  update(news: News): void {
    const text = `App – 🔔 ${news.reporter}: ${news.headline}`;
    this.deliver(createNotification(this.channelId, news.id, text));
  }
}
