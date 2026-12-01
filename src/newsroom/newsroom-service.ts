import { MobileAppChannel } from "@/domain/channels/mobile-app-channel";
import { TvChannel } from "@/domain/channels/tv-channel";
import { WebChannel } from "@/domain/channels/web-channel";
import { createNews } from "@/domain/news";
import { NewsAgency } from "@/domain/news-agency";
import type { NewsObserver } from "@/domain/news-observer";
import type { ChannelId } from "@/domain/notification";
import { newsRepository } from "@/storage/news-repository";
import { notificationRepository } from "@/storage/notification-repository";
import { subscriptionRepository } from "@/storage/subscription-repository";

const channels: Record<ChannelId, NewsObserver> = {
  web: new WebChannel(notificationRepository.add),
  tv: new TvChannel(notificationRepository.add),
  app: new MobileAppChannel(notificationRepository.add),
};

function createAgencyWithSubscribedChannels(): NewsAgency {
  const agency = new NewsAgency();
  subscriptionRepository.findAll().forEach((channelId) => agency.subscribe(channels[channelId]));
  return agency;
}

export function publishNews(reporter: string, headline: string): void {
  const news = createNews(reporter, headline);
  newsRepository.add(news);
  createAgencyWithSubscribedChannels().publish(news);
}

export function toggleSubscription(channelId: ChannelId): void {
  subscriptionRepository.toggle(channelId);
}

export function clearNewsroom(): void {
  newsRepository.clear();
  notificationRepository.clear();
}
