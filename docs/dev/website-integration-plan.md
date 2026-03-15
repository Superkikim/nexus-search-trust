# nexus-prod.dev Integration Plan

## Target URLs

- `/products/nexus-search-trust`
- `/docs/nexus-search-trust`

## Required pages/content

- Product card in products index
- Product page describing cautious reputation model
- Docs entry for extension install + usage
- FAQ page for scope and safety language
- Privacy page covering retained data and hashing
- Appeal / false-positive process page
- Contributor page for community reporting/moderation roadmap

## Astro integration approach

- Follow existing product-card conventions and route structure
- Add i18n message keys now with `en` catalog (future `fr`, `de`, `es` ready)
- Keep deployment workflow unchanged in existing GitHub Actions
- Reuse site-wide content components for consistency
