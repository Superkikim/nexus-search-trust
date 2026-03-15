export const DOMAIN_STATUSES = ['none', 'suspect', 'review', 'confirmed', 'rejected'] as const;

export type DomainStatus = (typeof DOMAIN_STATUSES)[number];

export const REPUTATION_LEVELS = ['hidden', 'suspect', 'light_warning', 'strong_warning'] as const;

export type ReputationLevel = (typeof REPUTATION_LEVELS)[number];

export const DOMAIN_STATUS_LABELS: Record<DomainStatus, string> = {
  none: 'No active community caution signal.',
  suspect: 'Some reports indicate potentially low relevance.',
  review: 'Under additional review due to repeated caution reports.',
  confirmed: 'Sustained community caution signal is present.',
  rejected: 'Reports were reviewed and not retained as active signal.',
};
