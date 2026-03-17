export const MESSAGE_KEYS = {
  warningTitle: 'warning.title',
  warningBody: 'warning.body',
  warningContinue: 'warning.continue',
  warningBack: 'warning.back',
  warningManage: 'warning.manage',
  warningInfoNote: 'warning.info_note',
  warningRemoveLocal: 'warning.remove_local',
  warningLocalRemoved: 'warning.local_removed',
  warningDomainLabel: 'warning.domain_label',
  warningSignalsLabel: 'warning.signals_label',
  warningDefaultSignal: 'warning.default_signal',
  reportedMisleading: 'signal.reported_misleading',
  potentiallyLowRelevance: 'signal.potentially_low_relevance',
  communityCautionSignal: 'signal.community_caution_signal',
  popupTitle: 'popup.title',
  popupDomainLabel: 'popup.domain_label',
  popupCommunityUnavailable: 'popup.community_unavailable',
  popupCommunityLevel: 'popup.community_level',
  popupLocalActive: 'popup.local_active',
  popupLocalInactive: 'popup.local_inactive',
  popupMarkLocal: 'popup.mark_local',
  popupRemoveLocal: 'popup.remove_local',
  popupQueryLabel: 'popup.query_label',
  popupReasonLabel: 'popup.reason_label',
  popupSubmitReport: 'popup.submit_report',
  popupOpenDocs: 'popup.open_docs',
  popupNoContext: 'popup.no_context',
  popupQueryRequired: 'popup.query_required',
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
    'warning.info_note':
      'This is an informational caution notice, not an automatic block. You can continue or adjust local settings.',
    'warning.remove_local': 'Remove local caution for this domain',
    'warning.local_removed': 'Local caution entry removed.',
    'warning.domain_label': 'Domain',
    'warning.signals_label': 'Signals',
    'warning.default_signal': 'community caution signal',
    'signal.reported_misleading': 'Reported as potentially misleading',
    'signal.potentially_low_relevance': 'Potentially low relevance',
    'signal.community_caution_signal': 'Community caution signal',
    'popup.title': 'Nexus Search Trust',
    'popup.domain_label': 'Domain',
    'popup.community_unavailable': 'No community signal available.',
    'popup.community_level': 'Community level',
    'popup.local_active': 'Local caution: active',
    'popup.local_inactive': 'Local caution: not active',
    'popup.mark_local': 'Mark Local Caution',
    'popup.remove_local': 'Remove Local Caution',
    'popup.query_label': 'Search Query (for report)',
    'popup.reason_label': 'Reason Code',
    'popup.submit_report': 'Submit Community Report',
    'popup.open_docs': 'Open Docs',
    'popup.no_context': 'Unable to load active tab context.',
    'popup.query_required': 'Query text is required for report submission.',
  },
};

export function t(key: MessageKey, locale: 'en' = 'en'): string {
  return MESSAGES[locale][key];
}
