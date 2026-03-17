import { normalizeDomainInput } from '@nexus-search-trust/shared';
import { browserAdapter } from '../adapters/browser-api.js';
import { DomainPolicyStore } from '../core/domain-policy-store.js';
import { getReputationForDomain } from '../core/reputation-client.js';
import { submitCommunityReport } from '../core/report-client.js';
import { evaluateWarningDecision } from '../core/warning-policy.js';
import type { ExtensionMessage, ExtensionMessageResult } from '../shared/messages.js';

const store = new DomainPolicyStore();

async function maybeWarnBeforeNavigation(tabId: number, targetUrl: string) {
  const normalized = normalizeDomainInput(targetUrl);
  const localPolicy = await store.getByDomain(normalized.canonicalDomain);

  const reputation = await getReputationForDomain(normalized.canonicalDomain).catch(() => null);
  const decision = evaluateWarningDecision(normalized.canonicalDomain, localPolicy, reputation);

  if (!decision.shouldWarn) {
    return;
  }

  const warningPage = browserAdapter.runtime.getURL('dist/content/warning-interstitial.html');
  const warningUrl = `${warningPage}?domain=${encodeURIComponent(
    normalized.canonicalDomain,
  )}&target=${encodeURIComponent(targetUrl)}&reasons=${encodeURIComponent(decision.reasons.join(','))}`;

  await browserAdapter.tabs.update(tabId, { url: warningUrl });
}

async function handleMessage(message: ExtensionMessage): Promise<ExtensionMessageResult> {
  if (message.type === 'nst/get-active-tab-context') {
    const tabs = await browserAdapter.tabs.query({ active: true, currentWindow: true });
    const active = tabs[0];
    if (!active?.url) {
      return { ok: false, message: 'No active tab URL.' };
    }

    const normalized = normalizeDomainInput(active.url);
    const policy = await store.getByDomain(normalized.canonicalDomain);
    const reputation = await getReputationForDomain(normalized.canonicalDomain).catch(() => null);

    return {
      ok: true,
      data: {
        url: active.url,
        domain: normalized.canonicalDomain,
        policy,
        reputation,
      },
    };
  }

  if (message.type === 'nst/set-local-blacklist') {
    if (message.blacklisted) {
      await store.upsert({ canonicalDomain: message.canonicalDomain, blacklisted: true });
      return { ok: true, message: 'Domain marked with local caution signal.' };
    }

    await store.remove(message.canonicalDomain);
    return { ok: true, message: 'Domain removed from local caution list.' };
  }

  if (message.type === 'nst/create-temporary-bypass') {
    const existing = await store.getByDomain(message.canonicalDomain);
    const bypassUntil = new Date(Date.now() + message.minutes * 60_000).toISOString();
    const nextPolicy = {
      canonicalDomain: message.canonicalDomain,
      blacklisted: existing?.blacklisted ?? true,
      allowBypassUntil: bypassUntil,
      ...(existing?.notes ? { notes: existing.notes } : {}),
    };

    await store.upsert(nextPolicy);

    return { ok: true, message: 'Temporary bypass recorded.' };
  }

  if (message.type === 'nst/submit-report') {
    const reportPayload = {
      url: message.url,
      queryText: message.queryText,
      sourceEngine: message.sourceEngine,
      reasonCode: message.reasonCode,
      ...(message.freeText ? { freeText: message.freeText } : {}),
      ...(message.evidenceTitle ? { evidenceTitle: message.evidenceTitle } : {}),
      ...(message.evidenceSnippet ? { evidenceSnippet: message.evidenceSnippet } : {}),
    };
    const result = await submitCommunityReport(reportPayload);

    return {
      ok: result.accepted,
      message:
        result.message ?? (result.accepted ? 'Report submitted.' : 'Report was not accepted.'),
    };
  }

  if (message.type === 'nst/get-local-policies') {
    const policies = await store.list();
    return {
      ok: true,
      data: policies,
    };
  }

  return {
    ok: false,
    message: 'Unsupported message type.',
  };
}

if (typeof browser !== 'undefined') {
  browserAdapter.runtime.onMessage.addListener((rawMessage) => {
    if (!rawMessage || typeof rawMessage !== 'object') {
      return Promise.resolve({ ok: false, message: 'Invalid message payload.' });
    }

    return handleMessage(rawMessage as ExtensionMessage);
  });

  browserAdapter.webNavigation?.onBeforeNavigate.addListener((details) => {
    if (details.frameId !== 0 || !details.url.startsWith('http')) {
      return;
    }

    void maybeWarnBeforeNavigation(details.tabId, details.url);
  });
}
