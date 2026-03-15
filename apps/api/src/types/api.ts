import type { DomainStatus, ReputationLevel } from '@nexus-search-trust/shared';

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export interface ApiReputationResponse {
  canonicalDomain: string;
  status: DomainStatus;
  level: ReputationLevel;
  score: number;
  confidenceScore: number;
  reportsCountRaw: number;
  reportsCountWeighted: number;
  uniqueReporters: number;
  queryDiversity: number;
  evidenceCount: number;
  anomalyPenalty: number;
  reasons: string[];
  updatedAt: string;
}
