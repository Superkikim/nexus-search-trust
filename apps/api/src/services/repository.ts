import type { DomainStatus, StoredReport } from '@nexus-search-trust/shared';
import type { ReputationLevel } from '@nexus-search-trust/shared';

export interface DomainRecord {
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

export interface AppealRecord {
  canonicalDomain: string;
  contact: string;
  message: string;
  createdAt: string;
}

export interface ReportRepository {
  saveReport(report: StoredReport): Promise<void>;
  listReportsByDomain(canonicalDomain: string): Promise<StoredReport[]>;
  listReportsByReporterAndDomain(
    reporterHash: string,
    canonicalDomain: string,
  ): Promise<StoredReport[]>;
  upsertDomain(record: DomainRecord): Promise<void>;
  getDomain(canonicalDomain: string): Promise<DomainRecord | null>;
  listDomains(limit: number): Promise<DomainRecord[]>;
  saveAppeal(appeal: AppealRecord): Promise<void>;
}
