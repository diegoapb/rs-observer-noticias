import { useMemo, useSyncExternalStore } from "react";
import type { BrowserStore } from "./browser-store";

export function useStoredValue<T>(store: BrowserStore, key: string, fallback: T): T {
  const raw = useSyncExternalStore(
    store.subscribe,
    () => store.readRaw(key),
    () => null,
  );
  return useMemo(() => (raw === null ? fallback : (JSON.parse(raw) as T)), [raw, fallback]);
}
