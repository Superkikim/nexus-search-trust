import { describe, expect, it } from 'vitest';
import { mapApiReputationToSnapshot } from '../src/core/reputation-client.js';

describe('reputation-client', () => {
  it('maps API snake_case payload to shared snapshot shape', () => {
    const value = mapApiReputationToSnapshot({
      domain: 'example.com',
      caution_level: 'suspect',
      score: 4.2,
      confidence_score: 0.48,
      reports_count_raw: 3,
      reports_count_weighted: 2.7,
      unique_reporters: 3,
      query_diversity: 2,
      evidence_count: 1,
      anomaly_penalty: 0,
      status: 'suspect',
      warning_text: 'Community caution signal present.',
      updated_at: '2026-03-17T00:00:00.000Z',
    });

    expect(value.canonicalDomain).toBe('example.com');
    expect(value.level).toBe('suspect');
    expect(value.confidenceScore).toBe(0.48);
    expect(value.reasons[0]).toContain('Community caution signal');
  });
});
