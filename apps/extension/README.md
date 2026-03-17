# @nexus-search-trust/extension

Firefox-first WebExtension implementation for Nexus Search Trust.

## Implemented MVP features

- mark current domain with local caution state (local blacklist behavior)
- remove local caution state
- warning interstitial before revisiting locally blacklisted or high-signal domains
- user override with temporary bypass window
- submit structured community report to backend API
- fetch community reputation with local TTL cache
- inject SERP caution badges on Google/Bing/DuckDuckGo links

## Runtime API target

Default backend endpoint:

- `https://api.nexus-prod.dev`

For local development, override API base through config package defaults if needed.

## Build and load

```bash
pnpm --filter @nexus-search-trust/extension build
```

Load temporary add-on in Firefox from:

- `apps/extension/dist/manifest.json`

## Quality checks

```bash
pnpm --filter @nexus-search-trust/extension lint
pnpm --filter @nexus-search-trust/extension typecheck
pnpm --filter @nexus-search-trust/extension test
```

## Portability

Browser-specific APIs are isolated behind adapter boundaries in `src/adapters` to ease Chromium migration.
