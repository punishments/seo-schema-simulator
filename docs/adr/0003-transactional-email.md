# ADR 0003: Transactional email for magic links

Status: Accepted (owner approved 2026-12-07)

## Context
Sign-in uses single-use email magic links.

## Decision
Use **Postmark** for transactional email, chosen for deliverability. Development uses a console transport that logs links locally, so no real email is sent during testing.

## Consequences
- Provider pricing and terms must be checked when the account is created.
- Magic-link tokens are stored hashed and expire quickly.
