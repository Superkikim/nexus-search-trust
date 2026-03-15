import { describe, expect, it } from 'vitest';
import { isMeaningfulContributionAllowed } from '../src/anti-abuse.js';

describe('isMeaningfulContributionAllowed', () => {
  it('blocks second contribution in 30-day window', () => {
    const allowed = isMeaningfulContributionAllowed(
      [
        {
          reporterHash: 'r-1',
          canonicalDomain: 'example.com',
          createdAt: '2026-03-01T00:00:00.000Z',
        },
      ],
      'r-1',
      'example.com',
      '2026-03-20T00:00:00.000Z',
    );

    expect(allowed).toBe(false);
  });

  it('allows contribution after window', () => {
    const allowed = isMeaningfulContributionAllowed(
      [
        {
          reporterHash: 'r-1',
          canonicalDomain: 'example.com',
          createdAt: '2026-01-01T00:00:00.000Z',
        },
      ],
      'r-1',
      'example.com',
      '2026-03-20T00:00:00.000Z',
    );

    expect(allowed).toBe(true);
  });
});
