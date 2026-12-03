# 0001. Record decisions as ADRs instead of tickets

- Status: Accepted
- Date: 2026-12-03

## Context
Work on AirportOps is small-team and agent-assisted. Tickets drift from the code and lose the reasoning behind a change.

## Decision
Each pushed change gets an ADR in `docs/adr/`, committed in the same PR as the change. No separate ticket tracker is required.

## Alternatives considered
- Issue tracker tickets: reasoning lives away from the code.
- Commit messages only: hard to browse and not structured.

## Consequences
Decisions are versioned and reviewable with the code. Trivial changes (typos, dependency bumps) may skip an ADR. Mattpocock skills that assume tickets (`to-tickets`, `triage`) are not installed.
