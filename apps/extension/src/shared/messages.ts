import type { ReportReasonCode } from '@nexus-search-trust/shared';

export type ExtensionMessage =
  | {
      type: 'nst/get-active-tab-context';
    }
  | {
      type: 'nst/set-local-blacklist';
      canonicalDomain: string;
      blacklisted: boolean;
    }
  | {
      type: 'nst/create-temporary-bypass';
      canonicalDomain: string;
      minutes: number;
    }
  | {
      type: 'nst/submit-report';
      url: string;
      queryText: string;
      sourceEngine: 'google' | 'bing' | 'duckduckgo' | 'other';
      reasonCode: ReportReasonCode;
      freeText?: string;
      evidenceTitle?: string;
      evidenceSnippet?: string;
    }
  | {
      type: 'nst/get-local-policies';
    };

export type ExtensionMessageResult = {
  ok: boolean;
  message?: string;
  data?: unknown;
};
