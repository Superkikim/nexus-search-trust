import { toReputationLevel } from '@nexus-search-trust/shared';
import { computeSignalWeight } from './weights.js';
import type { ScoreBreakdown, ScoreInputs } from './types.js';

function normalizeQuery(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function calculateScore(inputs: ScoreInputs): ScoreBreakdown {
  const weightedSignals = inputs.signals.map((signal) => ({
    ...signal,
    weight: computeSignalWeight(signal),
  }));

  const reportsCountRaw = weightedSignals.length;
  const reportsCountWeighted = weightedSignals.reduce((sum, item) => sum + item.weight, 0);
  const uniqueReporters = new Set(weightedSignals.map((item) => item.reporterHash)).size;
  const queryDiversity = new Set(weightedSignals.map((item) => normalizeQuery(item.queryText)))
    .size;
  const evidenceCount = weightedSignals.filter((item) => item.evidencePresent).length;
  const anomalyPenalty = weightedSignals.reduce(
    (sum, item) => sum + Math.min(item.anomalyScore ?? 0, 1),
    0,
  );

  const confidenceScore = Math.min(
    1,
    0.2 + uniqueReporters * 0.08 + queryDiversity * 0.04 + evidenceCount * 0.03,
  );

  const baselineScore = reportsCountWeighted + confidenceScore * 2.5 - anomalyPenalty;
  const finalScore = Math.max(0, baselineScore + (inputs.manualBonus ?? 0));

  return {
    reportsCountRaw,
    reportsCountWeighted,
    uniqueReporters,
    queryDiversity,
    evidenceCount,
    anomalyPenalty,
    confidenceScore,
    finalScore,
  };
}

export function classifyScore(score: number) {
  return toReputationLevel(score);
}
