import { describe, expect, it } from 'vitest';
import { calculateScore, classifyScore } from '../src/calculate-score.js';

describe('calculateScore', () => {
  it('applies weighted signals and confidence dimensions', () => {
    const output = calculateScore({
      canonicalDomain: 'example.com',
      signals: [
        {
          reporterHash: 'a',
          reporterAccountId: 'u-1',
          queryText: 'buy widget 3000',
          reasonCode: 'low_query_match',
          evidencePresent: true,
          reportAgeDays: 2,
          accountAgeDays: 700,
          trustTier: 'trusted',
        },
        {
          reporterHash: 'b',
          queryText: 'widget model 3000 sale',
          reasonCode: 'generic_landing_page',
          evidencePresent: false,
          reportAgeDays: 1,
          anomalyScore: 0.1,
        },
      ],
    });

    expect(output.reportsCountRaw).toBe(2);
    expect(output.reportsCountWeighted).toBeGreaterThan(1.5);
    expect(output.queryDiversity).toBe(2);
    expect(output.finalScore).toBeGreaterThan(2);
  });

  it('classifies thresholds correctly', () => {
    expect(classifyScore(2.9)).toBe('hidden');
    expect(classifyScore(3.1)).toBe('suspect');
    expect(classifyScore(7.2)).toBe('light_warning');
    expect(classifyScore(15.1)).toBe('strong_warning');
  });
});
