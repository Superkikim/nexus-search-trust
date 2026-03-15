import { normalizeDomainInput } from '@nexus-search-trust/shared';
import { browserAdapter } from '../adapters/browser-api.js';
import type { LocalDomainPolicy } from '../shared/types.js';

const STORAGE_KEY = 'nexusSearchTrust.localDomainPolicies';

export class DomainPolicyStore {
  async list(): Promise<LocalDomainPolicy[]> {
    const payload = await browserAdapter.storage.local.get<Record<string, LocalDomainPolicy[]>>({
      [STORAGE_KEY]: [],
    });
    return payload[STORAGE_KEY] ?? [];
  }

  async getByDomain(domainOrUrl: string): Promise<LocalDomainPolicy | null> {
    const normalized = normalizeDomainInput(domainOrUrl);
    const items = await this.list();
    return items.find((item) => item.canonicalDomain === normalized.canonicalDomain) ?? null;
  }

  async upsert(input: Omit<LocalDomainPolicy, 'updatedAt'>): Promise<LocalDomainPolicy> {
    const items = await this.list();
    const next: LocalDomainPolicy = {
      ...input,
      updatedAt: new Date().toISOString(),
    };

    const index = items.findIndex((item) => item.canonicalDomain === input.canonicalDomain);
    if (index === -1) {
      items.push(next);
    } else {
      items[index] = next;
    }

    await browserAdapter.storage.local.set({ [STORAGE_KEY]: items });
    return next;
  }

  async remove(canonicalDomain: string): Promise<void> {
    const items = await this.list();
    const filtered = items.filter((item) => item.canonicalDomain !== canonicalDomain);
    await browserAdapter.storage.local.set({ [STORAGE_KEY]: filtered });
  }
}
