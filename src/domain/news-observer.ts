import type { News } from "./news";
import type { ChannelId } from "./notification";

export interface NewsObserver {
  readonly channelId: ChannelId;
  update(news: News): void;
}
