# ADR 0004: Hosting

Status: Accepted (owner approved 2026-12-07)

## Context
The frontend is static. The API is a small Node service. The database is managed PostgreSQL.

## Decision
- Frontend: Cloudflare Pages.
- API: Fly.io.
- Database: Neon (managed PostgreSQL).

## Consequences
- Three providers to configure. Revisit if operating cost or complexity becomes a problem.
