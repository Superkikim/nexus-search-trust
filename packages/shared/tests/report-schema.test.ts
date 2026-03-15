import { describe, expect, it } from 'vitest';
import { reportSchema } from '../src/validation/report-schema.js';

const validPayload = {
  url: 'https://example.com/product/123',
  queryText: 'buy widget 123',
  sourceEngine: 'google',
  reasonCode: 'low_query_match',
  freeText: 'The landing page content does not match the query intent.',
  evidenceTitle: 'Buy Widget Online',
  evidenceSnippet: 'Page mostly contains unrelated affiliate links.',
  reporterHash: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  reporterAccountId: null,
  ipHash: 'bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
  userAgentHash: 'cccccccccccccccccccccccccccccccc',
};

describe('reportSchema', () => {
  it('accepts valid payload', () => {
    const parsed = reportSchema.parse(validPayload);
    expect(parsed.reasonCode).toBe('low_query_match');
  });

  it('rejects invalid reason code', () => {
    const bad = { ...validPayload, reasonCode: 'scam' };
    expect(() => reportSchema.parse(bad)).toThrowError();
  });
});
