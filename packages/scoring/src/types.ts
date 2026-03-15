import type { ReportReasonCode } from '@nexus-search-trust/shared';

export interface WeightedReportSignal {
  reporterHash: string;
  reporterAccountId?: string | null;
  queryText: string;
  reasonCode: ReportReasonCode;
  evidencePresent: boolean;
  reportAgeDays: number;
  accountAgeDays?: number;
  trustTier?: 'new' | 'standard' | 'trusted';
  anomalyScore?: number;
}

export interface ScoreInputs {
  canonicalDomain: string;
  signals: WeightedReportSignal[];
  manualBonus?: number;
  manualOverrideStatus?: 'none' | 'suspect' | 'review' | 'confirmed' | 'rejected';
}

export interface ScoreBreakdown {
  reportsCountRaw: number;
  reportsCountWeighted: number;
  uniqueReporters: number;
  queryDiversity: number;
  evidenceCount: number;
  anomalyPenalty: number;
  confidenceScore: number;
  finalScore: number;
}
