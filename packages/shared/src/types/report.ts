import type { ReportReasonCode } from '../constants/reason-codes.js';

export type SourceEngine = 'google' | 'bing' | 'duckduckgo' | 'other';

export interface DomainReportInput {
  url: string;
  queryText: string;
  sourceEngine: SourceEngine;
  reasonCode: ReportReasonCode;
  freeText?: string;
  evidenceTitle?: string;
  evidenceSnippet?: string;
  reporterHash: string;
  reporterAccountId?: string | null;
  ipHash: string;
  userAgentHash: string;
}

export interface StoredReport extends DomainReportInput {
  canonicalDomain: string;
  weight: number;
  decision: 'accepted' | 'downweighted' | 'rejected';
  createdAt: string;
}
