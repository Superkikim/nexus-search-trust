import { describe, expect, it } from 'vitest';
import { evaluateWarningDecision } from '../src/core/warning-policy.js';

describe('evaluateWarningDecision', () => {
  it('warns for local blacklist entries', () => {
    const decision = evaluateWarningDecision(
      'https://example.com',
      {
        canonicalDomain: 'example.com',
        blacklisted: true,
        updatedAt: new Date().toISOString(),
      },
      null,
    );

    expect(decision.shouldWarn).toBe(true);
    expect(decision.reasons).toContain('local_blacklist');
  });

  it('warns for strong community signal', () => {
    const decision = evaluateWarningDecision('https://example.com', null, {
      canonicalDomain: 'example.com',
      score: 16,
      confidenceScore: 0.7,
      reportsCountRaw: 14,
      reportsCountWeighted: 15.5,
      uniqueReporters: 10,
      queryDiversity: 9,
      evidenceCount: 7,
      anomalyPenalty: 0,
      level: 'strong_warning',
      status: 'confirmed',
      reasons: ['low_query_match'],
      updatedAt: new Date().toISOString(),
    });

    expect(decision.shouldWarn).toBe(true);
    expect(decision.reasons).toContain('community_signal');
  });

  it('does not warn when local bypass is active', () => {
    const decision = evaluateWarningDecision(
      'https://example.com',
      {
        canonicalDomain: 'example.com',
        blacklisted: true,
        allowBypassUntil: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
        updatedAt: new Date().toISOString(),
      },
      null,
    );

    expect(decision.shouldWarn).toBe(false);
  });
});
