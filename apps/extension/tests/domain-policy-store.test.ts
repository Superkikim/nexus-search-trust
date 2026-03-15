import { describe, expect, it } from 'vitest';
import { DomainPolicyStore } from '../src/core/domain-policy-store.js';

describe('DomainPolicyStore', () => {
  it('upserts and retrieves blacklist entry', async () => {
    const store = new DomainPolicyStore();
    const inserted = await store.upsert({
      canonicalDomain: 'example.com',
      blacklisted: true,
      notes: 'Reported mismatch between query and landing page',
    });

    expect(inserted.blacklisted).toBe(true);

    const fetched = await store.getByDomain('https://www.example.com/page');
    expect(fetched?.canonicalDomain).toBe('example.com');
    expect(fetched?.blacklisted).toBe(true);
  });

  it('removes entry', async () => {
    const store = new DomainPolicyStore();
    await store.upsert({
      canonicalDomain: 'remove-me.org',
      blacklisted: true,
    });

    await store.remove('remove-me.org');
    const fetched = await store.getByDomain('remove-me.org');
    expect(fetched).toBeNull();
  });
});
