import type { News } from "../news";
import type { NewsObserver } from "../news-observer";
import { createNotification, type NotificationSink } from "../notification";

export class TvChannel implements NewsObserver {
  readonly channelId = "tv";

  constructor(private readonly deliver: NotificationSink) {}

  update(news: News): void {
    const text = `TV – ÚLTIMA HORA: ${news.headline.toUpperCase()}`;
    this.deliver(createNotification(this.channelId, news.id, text));
  }
}
