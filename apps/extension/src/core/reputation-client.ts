import { DEFAULT_API_BASE_URL } from '@nexus-search-trust/config';
import {
  REPUTATION_TTL_SECONDS,
  normalizeDomainInput,
  type ReputationSnapshot,
} from '@nexus-search-trust/shared';
import type { ReputationCacheRecord } from '../shared/types.js';

const API_BASE = `${DEFAULT_API_BASE_URL}/api/v1`;

const cache = new Map<string, ReputationCacheRecord>();

async function fetchReputation(domain: string): Promise<ReputationSnapshot> {
  const params = new URLSearchParams({ domain });
  const response = await fetch(`${API_BASE}/reputation?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`Reputation request failed (${response.status}).`);
  }

  return (await response.json()) as ReputationSnapshot;
}

export async function getReputationForDomain(domainOrUrl: string): Promise<ReputationSnapshot> {
  const normalized = normalizeDomainInput(domainOrUrl);
  const now = Date.now();
  const existing = cache.get(normalized.canonicalDomain);

  if (existing && existing.expiresAt > now) {
    return existing.data;
  }

  const data = await fetchReputation(normalized.canonicalDomain);
  cache.set(normalized.canonicalDomain, {
    data,
    expiresAt: now + REPUTATION_TTL_SECONDS * 1000,
  });

  return data;
}

export async function getReputationBatch(domains: string[]): Promise<ReputationSnapshot[]> {
  const uniqueDomains = [
    ...new Set(domains.map((item) => normalizeDomainInput(item).canonicalDomain)),
  ];

  const results = await Promise.all(uniqueDomains.map((domain) => getReputationForDomain(domain)));
  return results;
}
