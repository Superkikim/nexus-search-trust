export interface StorageArea {
  get<T>(keys?: string | string[] | Record<string, unknown>): Promise<T>;
  set(items: Record<string, unknown>): Promise<void>;
}

export interface BrowserAdapter {
  storage: {
    local: StorageArea;
  };
  tabs: {
    create(details: { url: string }): Promise<void>;
    update(tabId: number, details: { url?: string }): Promise<void>;
    query(details: {
      active: boolean;
      currentWindow: boolean;
    }): Promise<Array<{ id?: number; url?: string }>>;
  };
  runtime: {
    getURL(path: string): string;
    sendMessage<T>(message: unknown): Promise<T>;
    onMessage: {
      addListener(handler: (message: unknown) => unknown): void;
    };
  };
  webNavigation?: {
    onBeforeNavigate: {
      addListener(
        handler: (details: { frameId: number; url: string; tabId: number }) => void,
      ): void;
    };
  };
}

const fallbackStorage = new Map<string, unknown>();

function fallbackGet<T>(keys?: string | string[] | Record<string, unknown>): T {
  if (!keys) {
    return Object.fromEntries(fallbackStorage.entries()) as T;
  }

  if (typeof keys === 'string') {
    return { [keys]: fallbackStorage.get(keys) } as T;
  }

  if (Array.isArray(keys)) {
    return Object.fromEntries(keys.map((key) => [key, fallbackStorage.get(key)])) as T;
  }

  const withDefaults = Object.fromEntries(
    Object.entries(keys).map(([key, fallback]) => [key, fallbackStorage.get(key) ?? fallback]),
  );
  return withDefaults as T;
}

export const browserAdapter: BrowserAdapter =
  typeof browser !== 'undefined'
    ? (browser as BrowserAdapter)
    : ({
        storage: {
          local: {
            get(keys) {
              return Promise.resolve(fallbackGet(keys));
            },
            set(items) {
              for (const [key, value] of Object.entries(items)) {
                fallbackStorage.set(key, value);
              }
              return Promise.resolve();
            },
          },
        },
        tabs: {
          create() {
            return Promise.resolve();
          },
          update() {
            return Promise.resolve();
          },
          query() {
            return Promise.resolve([]);
          },
        },
        runtime: {
          getURL(path: string) {
            return path;
          },
          sendMessage() {
            return Promise.resolve({} as never);
          },
          onMessage: {
            addListener() {
              return undefined;
            },
          },
        },
      } as BrowserAdapter);
