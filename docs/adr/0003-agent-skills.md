# 0003. Vendor agent skills into `.claude/skills`

- Status: Accepted
- Date: 2026-12-03

## Context
We want consistent engineering, React/Next.js and design guidance for Claude Code.

## Decision
Copy every skill from these sources into `.claude/skills/` (committed):
- `mattpocock/skills` (MIT): engineering, productivity, misc and in-progress groups (deprecated group excluded)
- `anthropics/skills`: all skills (each ships its own LICENSE.txt)
- `vercel-labs/agent-skills`: all skills
- `vercel/next.js` (`skills/`): all `next-*` skills

## Alternatives considered
Installing as a plugin (auto-updates, but unreviewed changes) — rejected for supply-chain reasons.

## Consequences
Skills are pinned to the copied snapshot; update manually. Several skills overlap with Claude Code's built-in or plugin skills (e.g. docx/pdf/pptx/xlsx); ticket-oriented ones (`to-tickets`, `triage`) conflict with ADR 0001 and should not be used. Licence for Matt Pocock's skills is in `.claude/MATTPOCOCK-LICENSE`; check the anthropics/skills and Vercel licences before redistributing.

## Addendum (2026-12-03)
Added: `mongodb/agent-skills` (Apache-2.0, official; `mongodb/scripts/create-ephemeral.sh` calls the Atlas API only when asked to provision a cluster), `tailwindcss` from `pedronauck/skills` (MIT; Tailwind Labs publishes no official skill), and `nextjs-route-handlers` from `davepoon/buildwithclaude` (MIT; community, no official Next.js endpoint skill exists — verify against `node_modules/next/dist/docs/`).

## Addendum 2 (2026-12-03)
Unneeded skills pruned; see ADR 0004.

## Addendum 3 (2026-12-03)
Added web animation skills from `emilkowalski/skills` (MIT; licence in `.claude/EMILKOWALSKI-LICENSE`): emil-design-eng, animate, improve-animations, review-animations, animation-performance, animation-vocabulary, choreograph, find-animation-opportunities, remove-animations, fix-layout-shift, break-ui, ask-emil. Excluded the Swift, Expo, mobile, gestures and Apple skills. `fix-layout-shift` includes a `shifts.cjs` script that drives a browser; review before running.
