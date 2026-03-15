import type { StoredReport } from '@nexus-search-trust/shared';
import type { AppealRecord, DomainRecord, ReportRepository } from './repository.js';

export class InMemoryRepository implements ReportRepository {
  private readonly reports: StoredReport[] = [];
  private readonly domains = new Map<string, DomainRecord>();
  private readonly appeals: AppealRecord[] = [];

  saveReport(report: StoredReport): Promise<void> {
    this.reports.push(report);
    return Promise.resolve();
  }

  listReportsByDomain(canonicalDomain: string): Promise<StoredReport[]> {
    return Promise.resolve(this.reports.filter((item) => item.canonicalDomain === canonicalDomain));
  }

  listReportsByReporterAndDomain(
    reporterHash: string,
    canonicalDomain: string,
  ): Promise<StoredReport[]> {
    return Promise.resolve(
      this.reports.filter(
        (item) => item.reporterHash === reporterHash && item.canonicalDomain === canonicalDomain,
      ),
    );
  }

  upsertDomain(record: DomainRecord): Promise<void> {
    this.domains.set(record.canonicalDomain, record);
    return Promise.resolve();
  }

  getDomain(canonicalDomain: string): Promise<DomainRecord | null> {
    return Promise.resolve(this.domains.get(canonicalDomain) ?? null);
  }

  listDomains(limit: number): Promise<DomainRecord[]> {
    return Promise.resolve(
      Array.from(this.domains.values())
        .sort((a, b) => b.score - a.score)
        .slice(0, limit),
    );
  }

  saveAppeal(appeal: AppealRecord): Promise<void> {
    this.appeals.push(appeal);
    return Promise.resolve();
  }
}
