import type { News } from "@/domain/news";
import { persistentStore } from "./browser-store";
import { useStoredValue } from "./use-stored-value";

const NEWS_KEY = "newsroom.news";
const NO_NEWS: News[] = [];

export const newsRepository = {
  findAll(): News[] {
    return persistentStore.read(NEWS_KEY, NO_NEWS);
  },

  add(news: News): void {
    persistentStore.write(NEWS_KEY, [news, ...newsRepository.findAll()]);
  },

  clear(): void {
    persistentStore.remove(NEWS_KEY);
  },
};

export function useNews(): News[] {
  return useStoredValue(persistentStore, NEWS_KEY, NO_NEWS);
}
