# AirportOps

Next.js (App Router) + TypeScript + Tailwind.

## Workflow
- No tickets. Every non-trivial change ships with an ADR in `docs/adr/` (use the `adr` skill) in the same commit/PR.
- Prefer the installed skills in `.claude/skills` (tdd, react-best-practices, web-design-guidelines, frontend-design, next-*).
- Before writing Next.js code, check `node_modules/next/dist/docs/` for the installed version's conventions.

## Git
- Never add `Co-Authored-By: Claude` lines, "Generated with Claude Code" footers, or any other AI attribution to commit messages, PR descriptions or code comments.
