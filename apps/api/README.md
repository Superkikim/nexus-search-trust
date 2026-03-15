# @nexus-search-trust/api

Fastify API for Nexus Search Trust.

## Endpoints

- `POST /api/v1/report`
- `GET /api/v1/reputation?domain=`
- `GET /api/v1/list`
- `POST /api/v1/appeal`
- `GET /health`

## Key behavior

- Validates all input with shared schema
- Canonicalizes domains server-side
- Applies anti-abuse guards (rate limits + meaningful contribution window)
- Uses weighted scoring model for caution classification

## Run

```bash
pnpm --filter @nexus-search-trust/api dev
```
