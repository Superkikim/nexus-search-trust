import { normalizeDomainInput, type ReputationSnapshot } from '@nexus-search-trust/shared';
import type { LocalDomainPolicy } from '../shared/types.js';

export interface WarningDecision {
  shouldWarn: boolean;
  reasons: string[];
}

function isBypassActive(policy: LocalDomainPolicy | null): boolean {
  if (!policy?.allowBypassUntil) {
    return false;
  }

  return new Date(policy.allowBypassUntil).getTime() > Date.now();
}

export function evaluateWarningDecision(
  domainOrUrl: string,
  policy: LocalDomainPolicy | null,
  reputation: ReputationSnapshot | null,
): WarningDecision {
  normalizeDomainInput(domainOrUrl);

  if (policy?.blacklisted && !isBypassActive(policy)) {
    return {
      shouldWarn: true,
      reasons: ['local_blacklist'],
    };
  }

  if (
    reputation &&
    (reputation.level === 'light_warning' || reputation.level === 'strong_warning')
  ) {
    return {
      shouldWarn: true,
      reasons: ['community_signal', ...reputation.reasons],
    };
  }

  return { shouldWarn: false, reasons: [] };
}
