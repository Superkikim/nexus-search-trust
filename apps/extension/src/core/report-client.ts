import { DEFAULT_API_BASE_URL } from '@nexus-search-trust/config';
import type { ReportReasonCode } from '@nexus-search-trust/shared';
import { getOrCreateReporterIdentity } from './reporter-identity.js';

const API_BASE = `${DEFAULT_API_BASE_URL}/api/v1`;

export async function submitCommunityReport(input: {
  url: string;
  queryText: string;
  sourceEngine: 'google' | 'bing' | 'duckduckgo' | 'other';
  reasonCode: ReportReasonCode;
  freeText?: string;
  evidenceTitle?: string;
  evidenceSnippet?: string;
}): Promise<{ accepted: boolean; message?: string }> {
  const reporterIdentity = await getOrCreateReporterIdentity();
  const response = await fetch(`${API_BASE}/report`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      url: input.url,
      query_text: input.queryText,
      source_engine: input.sourceEngine,
      reason_code: input.reasonCode,
      free_text: input.freeText,
      evidence_title: input.evidenceTitle,
      evidence_snippet: input.evidenceSnippet,
      reporter_hash: reporterIdentity,
    }),
  });

  if (!response.ok) {
    return {
      accepted: false,
      message: `Report failed (${response.status}).`,
    };
  }

  const payload = (await response.json()) as { accepted: boolean; message?: string };
  return payload.message
    ? {
        accepted: payload.accepted,
        message: payload.message,
      }
    : {
        accepted: payload.accepted,
      };
}
