import {
  normalizeDomainInput,
  reportSchema,
  toReputationLevel,
  type ReportSchemaInput,
  type DomainStatus,
  type StoredReport,
} from '@nexus-search-trust/shared';
import {
  calculateScore,
  isMeaningfulContributionAllowed,
  type WeightedReportSignal,
} from '@nexus-search-trust/scoring';
import { AppError } from '../lib/errors.js';
import { stableHash } from '../lib/hash.js';
import { MemoryRateLimiter } from '../lib/rate-limit.js';
import type { ApiReputationResponse } from '../types/api.js';
import type { ReportRepository } from './repository.js';

const dailyLimiter = new MemoryRateLimiter({ max: 12, windowMs: 24 * 60 * 60 * 1000 });
const weeklyLimiter = new MemoryRateLimiter({ max: 50, windowMs: 7 * 24 * 60 * 60 * 1000 });
const ipLimiter = new MemoryRateLimiter({ max: 60, windowMs: 60 * 60 * 1000 });

function mapLevelToStatus(level: ReturnType<typeof toReputationLevel>): DomainStatus {
  if (level === 'strong_warning') {
    return 'confirmed';
  }
  if (level === 'light_warning') {
    return 'review';
  }
  if (level === 'suspect') {
    return 'suspect';
  }
  return 'none';
}

function buildSignals(reports: StoredReport[]): WeightedReportSignal[] {
  return reports.map((report) => {
    const ageDays = Math.max(
      0,
      (Date.now() - new Date(report.createdAt).getTime()) / (1000 * 60 * 60 * 24),
    );
    const signal: WeightedReportSignal = {
      reporterHash: report.reporterHash,
      queryText: report.queryText,
      reasonCode: report.reasonCode,
      evidencePresent: Boolean(report.evidenceSnippet || report.evidenceTitle),
      reportAgeDays: ageDays,
      trustTier: report.reporterAccountId ? 'standard' : 'new',
      anomalyScore: report.decision === 'downweighted' ? 0.25 : 0,
    };

    if (report.reporterAccountId !== undefined) {
      signal.reporterAccountId = report.reporterAccountId;
      signal.accountAgeDays = 730;
    }

    return signal;
  });
}

function computeDecision(input: ReportSchemaInput): 'accepted' | 'downweighted' {
  if (!input.evidenceTitle && !input.evidenceSnippet && !input.freeText) {
    return 'downweighted';
  }

  return 'accepted';
}

function reportWeight(input: ReportSchemaInput, decision: 'accepted' | 'downweighted'): number {
  const base = input.reporterAccountId ? 1 : 0.65;
  return decision === 'accepted' ? base : base * 0.5;
}

export class ReputationService {
  constructor(private readonly repository: ReportRepository) {}

  async submitReport(rawBody: unknown, ipAddress: string): Promise<ApiReputationResponse> {
    const body = reportSchema.parse(rawBody);

    const parsedUrl = new URL(body.url);
    const normalized = normalizeDomainInput(parsedUrl.hostname);

    if (!dailyLimiter.consume(body.reporterHash) || !weeklyLimiter.consume(body.reporterHash)) {
      throw new AppError('RATE_LIMITED', 'Submission limit reached for this reporter.', 429);
    }

    if (!ipLimiter.consume(stableHash(ipAddress))) {
      throw new AppError('RATE_LIMITED_IP', 'Submission rate limit reached for this network.', 429);
    }

    const previous = await this.repository.listReportsByReporterAndDomain(
      body.reporterHash,
      normalized.canonicalDomain,
    );

    if (
      !isMeaningfulContributionAllowed(
        previous.map((item) => ({
          reporterHash: item.reporterHash,
          canonicalDomain: item.canonicalDomain,
          createdAt: item.createdAt,
        })),
        body.reporterHash,
        normalized.canonicalDomain,
        new Date().toISOString(),
      )
    ) {
      throw new AppError(
        'CONTRIBUTION_WINDOW_ACTIVE',
        'A meaningful report for this domain was already submitted recently.',
        409,
      );
    }

    const decision = computeDecision(body);

    const reportBase: Omit<StoredReport, 'canonicalDomain' | 'decision' | 'weight' | 'createdAt'> =
      {
        url: body.url,
        queryText: body.queryText,
        sourceEngine: body.sourceEngine,
        reasonCode: body.reasonCode,
        reporterHash: body.reporterHash,
        ipHash: body.ipHash,
        userAgentHash: body.userAgentHash,
      };

    if (body.freeText !== undefined) {
      reportBase.freeText = body.freeText;
    }
    if (body.evidenceTitle !== undefined) {
      reportBase.evidenceTitle = body.evidenceTitle;
    }
    if (body.evidenceSnippet !== undefined) {
      reportBase.evidenceSnippet = body.evidenceSnippet;
    }
    if (body.reporterAccountId !== undefined) {
      reportBase.reporterAccountId = body.reporterAccountId;
    }

    const report: StoredReport = {
      ...reportBase,
      canonicalDomain: normalized.canonicalDomain,
      decision,
      weight: reportWeight(body, decision),
      createdAt: new Date().toISOString(),
    };

    await this.repository.saveReport(report);

    return this.getReputation(normalized.canonicalDomain);
  }

  async getReputation(domainOrUrl: string): Promise<ApiReputationResponse> {
    const normalized = normalizeDomainInput(domainOrUrl);
    const reports = await this.repository.listReportsByDomain(normalized.canonicalDomain);
    const scoreOutput = calculateScore({
      canonicalDomain: normalized.canonicalDomain,
      signals: buildSignals(reports),
    });

    const level = toReputationLevel(scoreOutput.finalScore);
    const status = mapLevelToStatus(level);
    const reasons = [...new Set(reports.map((item) => item.reasonCode))].slice(0, 4);

    const response: ApiReputationResponse = {
      canonicalDomain: normalized.canonicalDomain,
      status,
      level,
      score: Number(scoreOutput.finalScore.toFixed(4)),
      confidenceScore: Number(scoreOutput.confidenceScore.toFixed(4)),
      reportsCountRaw: scoreOutput.reportsCountRaw,
      reportsCountWeighted: Number(scoreOutput.reportsCountWeighted.toFixed(4)),
      uniqueReporters: scoreOutput.uniqueReporters,
      queryDiversity: scoreOutput.queryDiversity,
      evidenceCount: scoreOutput.evidenceCount,
      anomalyPenalty: Number(scoreOutput.anomalyPenalty.toFixed(4)),
      reasons,
      updatedAt: new Date().toISOString(),
    };

    await this.repository.upsertDomain(response);
    return response;
  }

  async list(limit = 200): Promise<ApiReputationResponse[]> {
    const domains = await this.repository.listDomains(limit);
    return domains;
  }

  async submitAppeal(payload: unknown): Promise<{ accepted: true }> {
    const schema = reportSchema.pick({
      url: true,
      freeText: true,
      reporterHash: true,
    });

    const parsed = schema.parse(payload);
    const normalized = normalizeDomainInput(parsed.url);

    await this.repository.saveAppeal({
      canonicalDomain: normalized.canonicalDomain,
      contact: parsed.reporterHash,
      message: parsed.freeText ?? 'Appeal submitted without additional details.',
      createdAt: new Date().toISOString(),
    });

    return { accepted: true };
  }
}
