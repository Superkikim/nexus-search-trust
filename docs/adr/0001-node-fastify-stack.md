# ADR 0001: Backend Stack Choice (Node + Fastify)

## Status

Accepted

## Context

The extension and core logic are TypeScript-first. We need a pragmatic backend with strict validation, good performance, and easy shared package reuse.

## Decision

Use Node.js + Fastify + TypeScript + Zod.

## Consequences

- Positive: shared typing and domain logic across backend and extension, low cognitive load for contributors
- Positive: straightforward performance and plugin ecosystem
- Tradeoff: Python/Laravel contributors face onboarding overhead
