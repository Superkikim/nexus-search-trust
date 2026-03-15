import { MESSAGE_KEYS, t } from '../i18n/messages.js';

function parseParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    domain: params.get('domain') ?? 'unknown-domain',
    target: params.get('target') ?? '/',
    reasons: (params.get('reasons') ?? '').split(',').filter(Boolean),
  };
}

function render() {
  const { domain, target, reasons } = parseParams();
  document.body.innerHTML = `
    <main style="max-width: 680px; margin: 48px auto; font-family: system-ui, sans-serif; line-height: 1.5; padding: 24px; border: 1px solid #ddd; border-radius: 12px;">
      <h1>${t(MESSAGE_KEYS.warningTitle)}</h1>
      <p>${t(MESSAGE_KEYS.warningBody)}</p>
      <p><strong>${t(MESSAGE_KEYS.warningDomainLabel)}:</strong> ${domain}</p>
      <p><strong>${t(MESSAGE_KEYS.warningSignalsLabel)}:</strong> ${
        reasons.join(', ') || t(MESSAGE_KEYS.warningDefaultSignal)
      }</p>
      <div style="display: flex; gap: 12px; margin-top: 24px;">
        <button id="continue" style="padding: 10px 14px;">${t(MESSAGE_KEYS.warningContinue)}</button>
        <button id="back" style="padding: 10px 14px;">${t(MESSAGE_KEYS.warningBack)}</button>
      </div>
    </main>
  `;

  const continueButton = document.getElementById('continue');
  const backButton = document.getElementById('back');

  continueButton?.addEventListener('click', () => {
    window.location.href = target;
  });

  backButton?.addEventListener('click', () => {
    window.history.back();
  });
}

render();
