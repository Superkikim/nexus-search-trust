export const MESSAGE_KEYS = {
  warningTitle: 'warning.title',
  warningBody: 'warning.body',
  warningContinue: 'warning.continue',
  warningBack: 'warning.back',
  warningManage: 'warning.manage',
  warningDomainLabel: 'warning.domain_label',
  warningSignalsLabel: 'warning.signals_label',
  warningDefaultSignal: 'warning.default_signal',
  reportedMisleading: 'signal.reported_misleading',
  potentiallyLowRelevance: 'signal.potentially_low_relevance',
  communityCautionSignal: 'signal.community_caution_signal',
} as const;

export type MessageKey = (typeof MESSAGE_KEYS)[keyof typeof MESSAGE_KEYS];

export const MESSAGES: Record<'en', Record<MessageKey, string>> = {
  en: {
    'warning.title': 'Community caution signal',
    'warning.body':
      'This domain was reported as potentially misleading or potentially low relevance.',
    'warning.continue': 'Continue anyway',
    'warning.back': 'Go back',
    'warning.manage': 'Manage local trust settings',
    'warning.domain_label': 'Domain',
    'warning.signals_label': 'Signals',
    'warning.default_signal': 'community caution signal',
    'signal.reported_misleading': 'Reported as potentially misleading',
    'signal.potentially_low_relevance': 'Potentially low relevance',
    'signal.community_caution_signal': 'Community caution signal',
  },
};

export function t(key: MessageKey, locale: 'en' = 'en'): string {
  return MESSAGES[locale][key];
}
