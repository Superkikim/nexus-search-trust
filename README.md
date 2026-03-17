# Nexus Search Trust

Nexus Search Trust is an open-source Firefox-first browser extension and backend service that helps users identify potentially misleading search-result destinations using cautious, community-oriented signals.

## Why this exists

Search results can lead to low-relevance or mismatched landing pages. Nexus Search Trust helps users:

- mark pages/domains as potentially misleading locally
- receive a caution warning before revisiting risky domains
- contribute structured reports to a shared reputation model
- inspect transparent, non-defamatory reputation signals

This project avoids alarmist wording, naive vote counters, and hard automatic blocking in the MVP.

## MVP highlights

- Firefox-first WebExtension architecture
- Browser-agnostic extension core with adapter boundary
- Versioned API (`/api/v1/*`) with strict input validation
- Domain normalization centralized in shared package
- Weighted scoring model with anti-abuse safeguards
- Local blacklist + warning override flow
- SERP badge injection for Google, Bing, DuckDuckGo
- i18n-ready message-key strategy (English content first)

## Monorepo structure

- `apps/api`: Fastify API for reporting, reputation, list export, and appeals
- `apps/extension`: Firefox-first extension with portability-oriented architecture
- `packages/shared`: shared domain types, constants, validation, normalization
- `packages/scoring`: weighted scoring + anti-abuse helpers
- `packages/config`: environment schema and config loading
- `docs/`: architecture, ADRs, API docs, dev docs, user docs
- `scripts/`: operational helpers

## Architecture summary

- Shared business rules are centralized in `packages/shared` and `packages/scoring`
- Extension and API consume shared logic to keep DRY boundaries
- API never trusts extension input blindly; it validates and canonicalizes server-side
- Scoring uses weighted trust contributions and anomaly penalties, not naive vote counts
- Wording remains cautious: "potentially misleading", "potentially low relevance", "community caution signal"

## Tech choices

- Language: TypeScript (strict mode)
- Backend: Fastify + Zod (pragmatic Node stack, shared code with extension)
- Data layer target: PostgreSQL + Redis (MVP includes in-memory repository adapter)
- Testing: Vitest
- Linting/formatting: ESLint + Prettier
- CI: GitHub Actions with lint, typecheck, test, and build gates

## Quick start

### 1. Install dependencies

```bash
pnpm install
```

### 2. Run quality gates

```bash
pnpm verify
```

### 3. Run API locally

```bash
pnpm --filter @nexus-search-trust/api dev
```

### 4. Build extension

```bash
pnpm --filter @nexus-search-trust/extension build
```

Load `apps/extension/dist/manifest.json` as a temporary Firefox add-on after running the extension build.

## Required docs

See:

- `docs/architecture/overview.md`
- `docs/api/openapi.md`
- `docs/dev/local-development.md`
- `docs/dev/deployment.md`
- `docs/user/guide.md`
- `docs/user/privacy.md`
- `docs/user/appeals.md`
- `docs/dev/scoring-model.md`
- `docs/dev/anti-abuse.md`
- `docs/dev/website-integration-plan.md`

## Project governance

- [CONTRIBUTING.md](./CONTRIBUTING.md)
- [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)
- [SECURITY.md](./SECURITY.md)
- [LICENSE](./LICENSE)

## Roadmap

- Persist API data with PostgreSQL and Prisma/SQL migrations
- Add Redis-backed distributed rate limiting and cache
- Implement moderation queue and review decisions
- Add signed extension release process
- Chromium adapter package and manifest v3 compatibility layer

## License

GPL-3.0-or-later with an additional author notice, aligned with `nexus-ai-chat-importer`.

This keeps the project open source and shareable, while preserving your ability as copyright holder to offer commercial licensing separately in the future (dual-licensing model).
