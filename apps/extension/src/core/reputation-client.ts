import { DEFAULT_API_BASE_URL } from '@nexus-search-trust/config';
import {
  REPUTATION_TTL_SECONDS,
  normalizeDomainInput,
  type ReputationLevel,
  type ReputationSnapshot,
} from '@nexus-search-trust/shared';
import type { ReputationCacheRecord } from '../shared/types.js';

type ApiReputationResponse = {
  domain: string;
  caution_level: ReputationLevel;
  score: number;
  confidence_score: number;
  reports_count_raw: number;
  reports_count_weighted: number;
  unique_reporters: number;
  query_diversity: number;
  evidence_count: number;
  anomaly_penalty: number;
  status: ReputationSnapshot['status'];
  warning_text?: string;
  updated_at: string;
};

const API_BASE = `${DEFAULT_API_BASE_URL}/api/v1`;

const cache = new Map<string, ReputationCacheRecord>();

export function mapApiReputationToSnapshot(payload: ApiReputationResponse): ReputationSnapshot {
  return {
    canonicalDomain: payload.domain,
    score: payload.score,
    confidenceScore: payload.confidence_score,
    reportsCountRaw: payload.reports_count_raw,
    reportsCountWeighted: payload.reports_count_weighted,
    uniqueReporters: payload.unique_reporters,
    queryDiversity: payload.query_diversity,
    evidenceCount: payload.evidence_count,
    anomalyPenalty: payload.anomaly_penalty,
    level: payload.caution_level,
    status: payload.status,
    reasons: payload.warning_text ? [payload.warning_text] : [],
    updatedAt: payload.updated_at,
  };
}

async function fetchReputation(domain: string): Promise<ReputationSnapshot> {
  const params = new URLSearchParams({ domain });
  const response = await fetch(`${API_BASE}/reputation?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`Reputation request failed (${response.status}).`);
  }

  const payload = (await response.json()) as ApiReputationResponse;
  return mapApiReputationToSnapshot(payload);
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
