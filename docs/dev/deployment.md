# Deployment Guide

## API target assumptions

- Host: `nexus-prod.dev`
- Runtime: Node service behind Apache/Nginx reverse proxy
- Data: PostgreSQL + Redis

## Environment variables

- `API_HOST`
- `API_PORT`
- `API_BASE_URL`
- `DATABASE_URL`
- `REDIS_URL`
- `CORS_ORIGINS`
- `LOG_LEVEL`

## Migration strategy

- Add SQL migration tool before production persistence adapter
- Keep schema versioned in repo
- Validate rollback path for each migration
