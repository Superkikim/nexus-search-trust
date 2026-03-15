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
  };
  runtime: {
    getURL(path: string): string;
  };
  webNavigation: {
    onBeforeNavigate: {
      addListener(
        callback: (details: { frameId: number; url: string; tabId: number }) => void,
      ): void;
    };
  };
};
