import type { News } from "./news";
import type { NewsObserver } from "./news-observer";

export class NewsAgency {
  private readonly observers = new Set<NewsObserver>();

  subscribe(observer: NewsObserver): void {
    this.observers.add(observer);
  }

  unsubscribe(observer: NewsObserver): void {
    this.observers.delete(observer);
  }

  publish(news: News): void {
    this.observers.forEach((observer) => observer.update(news));
  }
}
