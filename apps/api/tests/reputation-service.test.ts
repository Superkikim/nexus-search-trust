import { describe, expect, it } from 'vitest';
import { InMemoryRepository } from '../src/services/in-memory-repository.js';
import { ReputationService } from '../src/services/reputation-service.js';

function buildPayload(overrides: Record<string, unknown> = {}) {
  return {
    url: 'https://example.com/products/alpha',
    queryText: 'buy alpha product',
    sourceEngine: 'google',
    reasonCode: 'low_query_match',
    freeText: 'Potential mismatch between query and landing page.',
    evidenceTitle: 'Best prices',
    evidenceSnippet: 'Generic category page without target product details.',
    reporterHash: '11111111111111111111111111111111',
    reporterAccountId: null,
    ipHash: '22222222222222222222222222222222',
    userAgentHash: '33333333333333333333333333333333',
    ...overrides,
  };
}

describe('ReputationService', () => {
  it('submits report and returns reputation snapshot', async () => {
    const service = new ReputationService(new InMemoryRepository());

    const output = await service.submitReport(buildPayload(), '203.0.113.10');

    expect(output.canonicalDomain).toBe('example.com');
    expect(output.reportsCountRaw).toBe(1);
    expect(output.level).toBeTypeOf('string');
  });

  it('enforces one meaningful contribution per domain per reporter window', async () => {
    const service = new ReputationService(new InMemoryRepository());

    await service.submitReport(buildPayload(), '203.0.113.10');

    await expect(
      service.submitReport(
        buildPayload({
          queryText: 'alpha product second query',
          reasonCode: 'generic_landing_page',
        }),
        '203.0.113.10',
      ),
    ).rejects.toThrowError(/meaningful report/i);
  });
});
