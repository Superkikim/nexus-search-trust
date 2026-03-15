import { describe, expect, it } from 'vitest';
import { normalizeDomainInput } from '../src/utils/domain-normalization.js';

describe('normalizeDomainInput', () => {
  it('normalizes mixed-case URL to canonical eTLD+1', () => {
    const result = normalizeDomainInput('https://Sub.Example.co.uk/path?q=1');
    expect(result.hostname).toBe('sub.example.co.uk');
    expect(result.canonicalDomain).toBe('example.co.uk');
  });

  it('supports IDN/punycode hostnames', () => {
    const result = normalizeDomainInput('https://xn--bcher-kva.example/');
    expect(result.canonicalDomain).toBe('xn--bcher-kva.example');
  });

  it('normalizes bare domain input', () => {
    const result = normalizeDomainInput('docs.github.com');
    expect(result.canonicalDomain).toBe('github.com');
  });

  it('accepts IPv4 as canonical IP input', () => {
    const result = normalizeDomainInput('http://192.168.1.10/login');
    expect(result.isIp).toBe(true);
    expect(result.canonicalDomain).toBe('192.168.1.10');
  });

  it('throws for invalid input', () => {
    expect(() => normalizeDomainInput('')).toThrowError();
  });
});
