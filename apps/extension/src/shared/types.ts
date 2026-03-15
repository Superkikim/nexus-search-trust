import type { ReputationSnapshot } from '@nexus-search-trust/shared';

export interface LocalDomainPolicy {
  canonicalDomain: string;
  blacklisted: boolean;
  allowBypassUntil?: string;
  notes?: string;
  updatedAt: string;
}

export interface ReputationCacheRecord {
  data: ReputationSnapshot;
  expiresAt: number;
}

export interface BatchReputationResponse {
  items: ReputationSnapshot[];
}
