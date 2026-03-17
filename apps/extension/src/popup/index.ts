import { REPORT_REASON_CODES } from '@nexus-search-trust/shared';
import { browserAdapter } from '../adapters/browser-api.js';
import { MESSAGE_KEYS, t } from '../i18n/messages.js';
import type { ExtensionMessageResult } from '../shared/messages.js';

type ActiveContext = {
  url: string;
  domain: string;
  policy: {
    blacklisted: boolean;
    updatedAt: string;
  } | null;
  reputation: {
    level: 'hidden' | 'suspect' | 'light_warning' | 'strong_warning';
    score: number;
    confidenceScore: number;
  } | null;
};

async function sendMessage<T>(payload: unknown): Promise<T> {
  return browserAdapter.runtime.sendMessage<T>(payload);
}

function setStatus(text: string, kind: 'ok' | 'error' = 'ok') {
  const node = document.getElementById('status');
  if (!node) {
    return;
  }

  node.textContent = text;
  node.setAttribute('data-kind', kind);
}

async function getContext(): Promise<ActiveContext | null> {
  const result = await sendMessage<ExtensionMessageResult>({ type: 'nst/get-active-tab-context' });
  if (!result.ok || !result.data) {
    setStatus(result.message ?? t(MESSAGE_KEYS.popupNoContext), 'error');
    return null;
  }
  return result.data as ActiveContext;
}

function renderContext(context: ActiveContext) {
  const domainNode = document.getElementById('domain');
  const reputationNode = document.getElementById('reputation');
  const localNode = document.getElementById('local-policy');

  if (domainNode) {
    domainNode.textContent = context.domain;
  }

  if (reputationNode) {
    if (!context.reputation) {
      reputationNode.textContent = t(MESSAGE_KEYS.popupCommunityUnavailable);
    } else {
      reputationNode.textContent = `${t(MESSAGE_KEYS.popupCommunityLevel)}: ${context.reputation.level} (score ${context.reputation.score.toFixed(
        2,
      )})`;
    }
  }

  if (localNode) {
    localNode.textContent = context.policy?.blacklisted
      ? t(MESSAGE_KEYS.popupLocalActive)
      : t(MESSAGE_KEYS.popupLocalInactive);
  }
}

async function run() {
  const titleNode = document.getElementById('title');
  const domainLabelNode = document.getElementById('domain-label');
  const queryLabelNode = document.getElementById('query-label');
  const reasonLabelNode = document.getElementById('reason-label');
  const markLocalButton = document.getElementById('mark-local');
  const removeLocalButton = document.getElementById('remove-local');
  const submitReportButton = document.getElementById('submit-report');
  const openDocsButton = document.getElementById('open-docs');

  if (titleNode) titleNode.textContent = t(MESSAGE_KEYS.popupTitle);
  if (domainLabelNode) domainLabelNode.textContent = `${t(MESSAGE_KEYS.popupDomainLabel)}:`;
  if (queryLabelNode) queryLabelNode.textContent = t(MESSAGE_KEYS.popupQueryLabel);
  if (reasonLabelNode) reasonLabelNode.textContent = t(MESSAGE_KEYS.popupReasonLabel);
  if (markLocalButton) markLocalButton.textContent = t(MESSAGE_KEYS.popupMarkLocal);
  if (removeLocalButton) removeLocalButton.textContent = t(MESSAGE_KEYS.popupRemoveLocal);
  if (submitReportButton) submitReportButton.textContent = t(MESSAGE_KEYS.popupSubmitReport);
  if (openDocsButton) openDocsButton.textContent = t(MESSAGE_KEYS.popupOpenDocs);

  const context = await getContext();
  if (!context) {
    return;
  }

  renderContext(context);

  const reasonSelect = document.getElementById('reason') as HTMLSelectElement | null;
  const queryInput = document.getElementById('query') as HTMLInputElement | null;

  if (reasonSelect && reasonSelect.options.length === 0) {
    for (const reason of REPORT_REASON_CODES) {
      const option = document.createElement('option');
      option.value = reason;
      option.textContent = reason;
      reasonSelect.appendChild(option);
    }
  }

  markLocalButton?.addEventListener('click', () => {
    void (async () => {
      const result = await sendMessage<ExtensionMessageResult>({
        type: 'nst/set-local-blacklist',
        canonicalDomain: context.domain,
        blacklisted: true,
      });

      setStatus(result.message ?? 'Local caution updated.', result.ok ? 'ok' : 'error');
      if (result.ok) {
        const refreshed = await getContext();
        if (refreshed) {
          renderContext(refreshed);
        }
      }
    })();
  });

  removeLocalButton?.addEventListener('click', () => {
    void (async () => {
      const result = await sendMessage<ExtensionMessageResult>({
        type: 'nst/set-local-blacklist',
        canonicalDomain: context.domain,
        blacklisted: false,
      });

      setStatus(result.message ?? 'Local caution removed.', result.ok ? 'ok' : 'error');
      if (result.ok) {
        const refreshed = await getContext();
        if (refreshed) {
          renderContext(refreshed);
        }
      }
    })();
  });

  submitReportButton?.addEventListener('click', () => {
    void (async () => {
      const queryText = queryInput?.value?.trim() ?? '';
      if (!queryText) {
        setStatus(t(MESSAGE_KEYS.popupQueryRequired), 'error');
        return;
      }

      const reasonCode = (reasonSelect?.value ?? 'other') as (typeof REPORT_REASON_CODES)[number];

      const result = await sendMessage<ExtensionMessageResult>({
        type: 'nst/submit-report',
        url: context.url,
        queryText,
        sourceEngine: 'other',
        reasonCode,
      });

      setStatus(
        result.message ?? (result.ok ? 'Report sent.' : 'Report failed.'),
        result.ok ? 'ok' : 'error',
      );
    });
  });

  openDocsButton?.addEventListener('click', () => {
    void browserAdapter.tabs.create({ url: 'https://nexus-prod.dev/nexus-search-trust/docs/' });
  });
}

void run();
