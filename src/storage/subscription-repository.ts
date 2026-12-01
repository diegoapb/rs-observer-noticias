import type { ChannelId } from "@/domain/notification";
import { persistentStore } from "./browser-store";
import { useStoredValue } from "./use-stored-value";

const SUBSCRIPTIONS_KEY = "newsroom.subscriptions";
const ALL_CHANNELS: ChannelId[] = ["web", "tv", "app"];

export const subscriptionRepository = {
  findAll(): ChannelId[] {
    return persistentStore.read(SUBSCRIPTIONS_KEY, ALL_CHANNELS);
  },

  toggle(channelId: ChannelId): void {
    const subscribed = subscriptionRepository.findAll();
    const next = subscribed.includes(channelId)
      ? subscribed.filter((id) => id !== channelId)
      : [...subscribed, channelId];
    persistentStore.write(SUBSCRIPTIONS_KEY, next);
  },
};

export function useSubscriptions(): ChannelId[] {
  return useStoredValue(persistentStore, SUBSCRIPTIONS_KEY, ALL_CHANNELS);
}
