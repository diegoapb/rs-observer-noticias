import type { Notification } from "@/domain/notification";
import { persistentStore } from "./browser-store";
import { useStoredValue } from "./use-stored-value";

const NOTIFICATIONS_KEY = "newsroom.notifications";
const NO_NOTIFICATIONS: Notification[] = [];

export const notificationRepository = {
  findAll(): Notification[] {
    return persistentStore.read(NOTIFICATIONS_KEY, NO_NOTIFICATIONS);
  },

  add(notification: Notification): void {
    persistentStore.write(NOTIFICATIONS_KEY, [notification, ...notificationRepository.findAll()]);
  },

  clear(): void {
    persistentStore.remove(NOTIFICATIONS_KEY);
  },
};

export function useNotifications(): Notification[] {
  return useStoredValue(persistentStore, NOTIFICATIONS_KEY, NO_NOTIFICATIONS);
}
