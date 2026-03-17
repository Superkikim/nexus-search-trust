import { browserAdapter } from '../adapters/browser-api.js';

const STORAGE_KEY = 'nexusSearchTrust.reporterIdentity';

function randomId(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((item) => item.toString(16).padStart(2, '0'))
    .join('');
}

export async function getOrCreateReporterIdentity(): Promise<string> {
  const payload = await browserAdapter.storage.local.get<Record<string, string | undefined>>({
    [STORAGE_KEY]: undefined,
  });

  const existing = payload[STORAGE_KEY];
  if (existing) {
    return existing;
  }

  const generated = randomId();
  await browserAdapter.storage.local.set({ [STORAGE_KEY]: generated });
  return generated;
}
