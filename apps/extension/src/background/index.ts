import { normalizeDomainInput } from '@nexus-search-trust/shared';
import { browserAdapter } from '../adapters/browser-api.js';
import { DomainPolicyStore } from '../core/domain-policy-store.js';
import { getReputationForDomain } from '../core/reputation-client.js';
import { evaluateWarningDecision } from '../core/warning-policy.js';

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

if (typeof browser !== 'undefined') {
  browser.webNavigation.onBeforeNavigate.addListener((details) => {
    if (details.frameId !== 0 || !details.url.startsWith('http')) {
      return;
    }

    void maybeWarnBeforeNavigation(details.tabId, details.url);
  });
}
