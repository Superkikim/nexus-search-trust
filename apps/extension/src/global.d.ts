declare const browser: {
  storage: {
    local: {
      get<T>(keys?: string | string[] | Record<string, unknown>): Promise<T>;
      set(items: Record<string, unknown>): Promise<void>;
    };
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
      addListener(callback: (message: unknown) => unknown): void;
    };
  };
  webNavigation: {
    onBeforeNavigate: {
      addListener(
        callback: (details: { frameId: number; url: string; tabId: number }) => void,
      ): void;
    };
  };
};
