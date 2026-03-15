import type { DomainStatus } from '../constants/domain.js';
import type { ReputationLevel } from '../constants/domain.js';

export interface ReputationSnapshot {
  canonicalDomain: string;
  score: number;
  confidenceScore: number;
  reportsCountRaw: number;
  reportsCountWeighted: number;
  uniqueReporters: number;
  queryDiversity: number;
  evidenceCount: number;
  anomalyPenalty: number;
  level: ReputationLevel;
  status: DomainStatus;
  reasons: string[];
  updatedAt: string;
}
