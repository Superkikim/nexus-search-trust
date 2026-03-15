import { ONE_MEANINGFUL_CONTRIBUTION_WINDOW_DAYS } from '@nexus-search-trust/shared';

export interface ExistingContribution {
  reporterHash: string;
  canonicalDomain: string;
  createdAt: string;
}

export function isMeaningfulContributionAllowed(
  history: ExistingContribution[],
  reporterHash: string,
  canonicalDomain: string,
  nowIso: string,
): boolean {
  const now = new Date(nowIso);

  return !history.some((row) => {
    if (row.reporterHash !== reporterHash || row.canonicalDomain !== canonicalDomain) {
      return false;
    }

    const createdAt = new Date(row.createdAt);
    const diffMs = now.getTime() - createdAt.getTime();
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    return diffDays < ONE_MEANINGFUL_CONTRIBUTION_WINDOW_DAYS;
  });
}
