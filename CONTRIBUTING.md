# Contributing to Nexus Search Trust

## Principles

- DRY: shared logic belongs in `packages/shared` or `packages/scoring`
- Cautious language: avoid defamatory wording in UI, docs, and code labels
- Portability: keep browser-specific logic behind adapters
- Maintainability: small, focused PRs with tests and docs updates

## Setup

```bash
pnpm install
pnpm verify
```

## Development flow

1. Create a branch: `dev/<short-topic>`
2. Implement changes with tests
3. Run `pnpm verify`
4. Update docs for behavior changes
5. Open pull request using the template

## Coding standards

- Strict TypeScript only
- No duplicated validation rules across apps
- No ignored lint/type warnings
- No large TODO backlogs
- Keep error messages actionable and non-sensitive

## Review expectations

- Functional correctness and regressions
- Security and anti-abuse impact
- Privacy minimization
- i18n readiness (message keys, no scattered literals)
- Tests covering critical behavior changes
