# Final Architecture and Implementation Plan

## Phase 1: Foundations

- Monorepo setup with strict TypeScript
- Shared package boundaries defined
- CI quality gates and contributor docs enabled

## Phase 2: Shared Core

- Domain normalization, reason codes, statuses, thresholds
- Validation schemas and shared response contracts
- Scoring + anti-abuse helpers in dedicated package

## Phase 3: Backend API

- Implement versioned endpoints
- Enforce validation/canonicalization
- Apply anti-abuse and weighted scoring
- Expose reputation/list/appeal APIs

## Phase 4: Extension

- Build Firefox-first adapters and background flow
- Add local blacklist/warning behavior with override
- Add SERP domain badge integration with batch fetching + TTL cache
- Keep language cautious and i18n-ready

## Phase 5: Operationalization

- Production persistence adapter (PostgreSQL)
- Redis-backed rate limits/cache
- Moderation and appeal review workflow
- nexus-prod.dev product/docs/privacy integration
