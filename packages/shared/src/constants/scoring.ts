import type { ReputationLevel } from './domain.js';

export const SCORE_THRESHOLDS = {
  suspectMin: 3,
  lightWarningMin: 7,
  strongWarningMin: 15,
} as const;

export const REPUTATION_TTL_SECONDS = 15 * 60;

export const ONE_MEANINGFUL_CONTRIBUTION_WINDOW_DAYS = 30;

export const MAX_REPORTS_PER_DAY = 12;
export const MAX_REPORTS_PER_WEEK = 50;

export function toReputationLevel(score: number): ReputationLevel {
  if (score >= SCORE_THRESHOLDS.strongWarningMin) {
    return 'strong_warning';
  }

  if (score >= SCORE_THRESHOLDS.lightWarningMin) {
    return 'light_warning';
  }

  if (score >= SCORE_THRESHOLDS.suspectMin) {
    return 'suspect';
  }

  return 'hidden';
}
