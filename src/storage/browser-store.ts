type Listener = () => void;

export class BrowserStore {
  private readonly listeners = new Set<Listener>();

  constructor(private readonly storage: () => Storage) {}

  readRaw(key: string): string | null {
    return this.storage().getItem(key);
  }

  read<T>(key: string, fallback: T): T {
    const raw = this.readRaw(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  }

  write<T>(key: string, value: T): void {
    this.storage().setItem(key, JSON.stringify(value));
    this.notifyListeners();
  }

  remove(key: string): void {
    this.storage().removeItem(key);
    this.notifyListeners();
  }

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    window.addEventListener("storage", listener);
    return () => {
      this.listeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  };

  private notifyListeners(): void {
    this.listeners.forEach((listener) => listener());
  }
}

export const persistentStore = new BrowserStore(() => window.localStorage);
export const tabStore = new BrowserStore(() => window.sessionStorage);
