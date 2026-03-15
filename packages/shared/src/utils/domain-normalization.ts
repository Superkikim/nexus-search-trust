import { getDomain, getHostname, parse } from 'tldts';

const FALLBACK_SCHEMES = ['http://', 'https://'];

function normalizeCandidate(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return trimmed;
  }

  if (/^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed)) {
    return trimmed;
  }

  return `${FALLBACK_SCHEMES[0]}${trimmed}`;
}

export interface NormalizedDomain {
  hostname: string;
  canonicalDomain: string;
  isIcann: boolean;
  isIp: boolean;
}

export function normalizeDomainInput(rawInput: string): NormalizedDomain {
  const candidate = normalizeCandidate(rawInput);
  const parsedHostname = getHostname(candidate);

  if (!parsedHostname) {
    throw new Error('Invalid domain input.');
  }

  const parsed = parse(candidate, {
    allowPrivateDomains: false,
    validateHostname: true,
  });

  const canonical = getDomain(candidate, {
    allowPrivateDomains: false,
  });

  const hostname = parsedHostname.toLowerCase();

  if (parsed.isIp) {
    return {
      hostname,
      canonicalDomain: hostname,
      isIcann: false,
      isIp: true,
    };
  }

  if (!canonical) {
    throw new Error('Unable to derive canonical domain.');
  }

  return {
    hostname,
    canonicalDomain: canonical.toLowerCase(),
    isIcann: parsed.isIcann ?? true,
    isIp: false,
  };
}
