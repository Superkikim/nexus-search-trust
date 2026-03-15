import type { WeightedReportSignal } from './types.js';

const ACCOUNT_TIER_MULTIPLIER = {
  new: 0.9,
  standard: 1,
  trusted: 1.2,
} as const;

export function computeSignalWeight(signal: WeightedReportSignal): number {
  const base = signal.reporterAccountId ? 1 : 0.65;
  const tier = signal.trustTier ?? 'standard';
  const ageBoost = signal.accountAgeDays && signal.accountAgeDays > 365 ? 0.2 : 0;
  const evidenceBoost = signal.evidencePresent ? 0.15 : 0;
  const freshnessMultiplier =
    signal.reportAgeDays > 180 ? 0.75 : signal.reportAgeDays > 90 ? 0.9 : 1;
  const anomalyDiscount = 1 - Math.min(Math.max(signal.anomalyScore ?? 0, 0), 0.5);

  return Math.max(
    0,
    (base + ageBoost + evidenceBoost) *
      ACCOUNT_TIER_MULTIPLIER[tier] *
      freshnessMultiplier *
      anomalyDiscount,
  );
}
