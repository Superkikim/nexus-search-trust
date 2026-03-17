import { browserAdapter } from '../adapters/browser-api.js';
import { MESSAGE_KEYS, t } from '../i18n/messages.js';
import type { ExtensionMessageResult } from '../shared/messages.js';

function parseParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    domain: params.get('domain') ?? 'unknown-domain',
    target: params.get('target') ?? '/',
    reasons: (params.get('reasons') ?? '').split(',').filter(Boolean),
  };
}

async function sendMessage<T>(payload: unknown): Promise<T> {
  return browserAdapter.runtime.sendMessage<T>(payload);
}

function render() {
  const { domain, target, reasons } = parseParams();
  document.body.innerHTML = `
    <main style="max-width: 720px; margin: 40px auto; font-family: -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif; line-height: 1.5; padding: 24px; border: 1px solid #ddd; border-radius: 12px; background: #fff; color: #1d1d1f;">
      <h1 style="margin-top: 0;">${t(MESSAGE_KEYS.warningTitle)}</h1>
      <p>${t(MESSAGE_KEYS.warningBody)}</p>
      <p><strong>${t(MESSAGE_KEYS.warningDomainLabel)}:</strong> ${domain}</p>
      <p><strong>${t(MESSAGE_KEYS.warningSignalsLabel)}:</strong> ${
        reasons.join(', ') || t(MESSAGE_KEYS.warningDefaultSignal)
      }</p>
      <p style="color: #555;">${t(MESSAGE_KEYS.warningInfoNote)}</p>
      <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 24px;">
        <button id="continue" style="padding: 10px 14px;">${t(MESSAGE_KEYS.warningContinue)}</button>
        <button id="back" style="padding: 10px 14px;">${t(MESSAGE_KEYS.warningBack)}</button>
        <button id="remove-local" style="padding: 10px 14px;">${t(MESSAGE_KEYS.warningRemoveLocal)}</button>
      </div>
      <p id="status" style="margin-top: 14px; color: #555;"></p>
    </main>
  `;

  const continueButton = document.getElementById('continue');
  const backButton = document.getElementById('back');
  const removeLocalButton = document.getElementById('remove-local');
  const statusNode = document.getElementById('status');

  continueButton?.addEventListener('click', () => {
    void (async () => {
      const result = await sendMessage<ExtensionMessageResult>({
        type: 'nst/create-temporary-bypass',
        canonicalDomain: domain,
        minutes: 20,
      });

      if (!result.ok) {
        if (statusNode) {
          statusNode.textContent = result.message ?? 'Unable to set temporary bypass.';
        }
        return;
      }

      window.location.href = target;
    })();
  });

  removeLocalButton?.addEventListener('click', () => {
    void (async () => {
      const result = await sendMessage<ExtensionMessageResult>({
        type: 'nst/set-local-blacklist',
        canonicalDomain: domain,
        blacklisted: false,
      });

      if (statusNode) {
        statusNode.textContent = result.message ?? t(MESSAGE_KEYS.warningLocalRemoved);
      }
    });
  });

  backButton?.addEventListener('click', () => {
    window.history.back();
  });
}

render();
