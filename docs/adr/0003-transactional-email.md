# ADR 0003: Transactional email for magic links

Status: Proposed (pending owner review)

## Context
Sign-in uses single-use email magic links.

## Decision
Use **Postmark** for transactional email, chosen for deliverability. Development uses a console transport that logs links locally, so no real email is sent during testing.

## Consequences
- Provider pricing and terms must be checked when the account is created.
- Magic-link tokens are stored hashed and expire quickly.
