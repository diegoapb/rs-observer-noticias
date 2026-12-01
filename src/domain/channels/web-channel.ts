import type { News } from "../news";
import type { NewsObserver } from "../news-observer";
import { createNotification, type NotificationSink } from "../notification";

export class WebChannel implements NewsObserver {
  readonly channelId = "web";

  constructor(private readonly deliver: NotificationSink) {}

  update(news: News): void {
    const text = `Web – ${news.headline} (por ${news.reporter})`;
    this.deliver(createNotification(this.channelId, news.id, text));
  }
}
