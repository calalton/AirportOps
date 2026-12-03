# 0002. Use Next.js (App Router, TypeScript, Tailwind)

- Status: Accepted
- Date: 2026-12-03

## Context
We need a web front end for AirportOps.

## Decision
Scaffold with `create-next-app`: Next.js App Router, React, TypeScript, Tailwind CSS, ESLint, `src/` directory, npm. All starter demo content was removed.

## Alternatives considered
Not evaluated; chosen by the project owner.

## Consequences
Follow Next.js conventions. The scaffold's generated `AGENTS.md` was deleted; Next's official skills are vendored instead (see 0003). `next dev` may re-create `AGENTS.md`.
