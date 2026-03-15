# @nexus-search-trust/extension

Firefox-first WebExtension implementation for Nexus Search Trust.

## Responsibilities

- Local domain caution policies (blacklist + bypass)
- Warning interstitial before revisits when needed
- SERP caution badges on supported engines
- Reputation fetch + local TTL cache
- Cautious, non-defamatory user wording

## Portability

Browser-specific APIs are isolated behind adapter boundaries in `src/adapters`.
