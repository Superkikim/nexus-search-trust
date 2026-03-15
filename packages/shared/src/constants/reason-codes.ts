export const REPORT_REASON_CODES = [
  'product_not_present',
  'generic_landing_page',
  'seo_bait_title',
  'soft_redirect',
  'affiliate_spam',
  'low_query_match',
  'other',
] as const;

export type ReportReasonCode = (typeof REPORT_REASON_CODES)[number];
