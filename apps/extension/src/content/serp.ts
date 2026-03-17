import { normalizeDomainInput } from '@nexus-search-trust/shared';
import { getReputationBatch } from '../core/reputation-client.js';
import { MESSAGE_KEYS, t } from '../i18n/messages.js';

function collectCandidateDomains(): string[] {
  const anchors = Array.from(document.querySelectorAll('a[href]'));

  return anchors
    .map((anchor) => anchor.getAttribute('href'))
    .filter((href): href is string => Boolean(href && href.startsWith('http')))
    .flatMap((href) => {
      try {
        return [normalizeDomainInput(href).canonicalDomain];
      } catch {
        return [];
      }
    })
    .slice(0, 40);
}

function applyBadge(domain: string, text: string) {
  const anchors = Array.from(document.querySelectorAll('a[href]')).filter((anchor) => {
    const href = anchor.getAttribute('href');
    if (!href || !href.startsWith('http')) {
      return false;
    }

    try {
      return normalizeDomainInput(href).canonicalDomain === domain;
    } catch {
      return false;
    }
  });

  for (const node of anchors.slice(0, 5)) {
    if (node.querySelector('[data-nst-serp-badge="1"]')) {
      continue;
    }

    const badge = document.createElement('span');
    badge.setAttribute('data-nst-serp-badge', '1');
    badge.textContent = ` ${text}`;
    badge.style.marginLeft = '6px';
    badge.style.padding = '2px 6px';
    badge.style.borderRadius = '999px';
    badge.style.fontSize = '11px';
    badge.style.backgroundColor = '#fff5d1';
    badge.style.color = '#7a5200';
    badge.style.border = '1px solid #e8c36a';
    node.appendChild(badge);
  }
}

async function run() {
  const domains = collectCandidateDomains();
  if (!domains.length) {
    return;
  }

  const reputations = await getReputationBatch(domains).catch(() => []);

  for (const item of reputations) {
    if (item.level === 'hidden') {
      continue;
    }

    const label =
      item.level === 'suspect'
        ? t(MESSAGE_KEYS.potentiallyLowRelevance)
        : t(MESSAGE_KEYS.communityCautionSignal);

    applyBadge(item.canonicalDomain, label);
  }
}

void run();
