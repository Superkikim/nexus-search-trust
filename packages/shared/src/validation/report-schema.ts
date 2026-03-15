import { z } from 'zod';
import { REPORT_REASON_CODES } from '../constants/reason-codes.js';

const hashSchema = z.string().trim().min(16).max(255);

export const reportSchema = z.object({
  url: z.string().trim().url().max(2048),
  queryText: z.string().trim().min(1).max(512),
  sourceEngine: z.enum(['google', 'bing', 'duckduckgo', 'other']),
  reasonCode: z.enum(REPORT_REASON_CODES),
  freeText: z.string().trim().max(4000).optional(),
  evidenceTitle: z.string().trim().max(512).optional(),
  evidenceSnippet: z.string().trim().max(2000).optional(),
  reporterHash: hashSchema,
  reporterAccountId: z.string().trim().max(128).nullable().optional(),
  ipHash: hashSchema,
  userAgentHash: hashSchema,
});

export type ReportSchemaInput = z.infer<typeof reportSchema>;
