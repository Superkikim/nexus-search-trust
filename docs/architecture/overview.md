# Architecture Overview

## Design goals

- DRY shared logic across extension and backend
- Cautious reputation language and behavior
- Firefox-first with clear Chromium portability path
- Anti-abuse by design
- i18n-ready architecture from day one

## Monorepo boundaries

- `packages/shared`: canonical domain logic, schemas, statuses, reason codes
- `packages/scoring`: weighted scoring + anti-abuse helpers
- `apps/api`: untrusted-input boundary, persistence and API exposure
- `apps/extension`: user UX and browser integration layer

## Extension architecture

- `core/`: policy/reputation/warning decisions
- `adapters/`: browser API wrappers
- `background/`: navigation checks and warning routing
- `content/`: SERP badges + warning page logic
- `i18n/`: centralized message keys and catalogs

## Backend architecture

- Route layer: versioned endpoints
- Service layer: validation, normalization, anti-abuse checks, scoring
- Repository interface: swappable persistence
- Current adapter: in-memory (MVP bootstrap)
- Planned adapters: PostgreSQL primary + Redis cache/rate-limit support

## Data model (target)

- `domains`
- `reports`
- `domain_query_stats`
- `appeals`

Fields and semantics follow project requirements in root README and API docs.
