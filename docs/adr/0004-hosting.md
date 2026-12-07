# ADR 0004: Hosting

Status: Proposed (pending owner review)

## Context
The frontend is static. The API is a small Node service. The database is managed PostgreSQL.

## Decision
- Frontend: Cloudflare Pages.
- API: Fly.io.
- Database: Neon (managed PostgreSQL).

## Consequences
- Three providers to configure. Revisit if operating cost or complexity becomes a problem.
