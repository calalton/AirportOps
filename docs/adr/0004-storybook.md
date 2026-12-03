# 0004. Add Storybook for component development

- Status: Accepted
- Date: 2026-12-03

## Context
We want to build and review UI components in isolation, with accessibility checks and agent-friendly workflows.

## Decision
Run `npx storybook@latest init` (`@storybook/nextjs-vite`, addons: docs, a11y, vitest, chromatic). Keep Storybook's official skills in `.claude/skills` (`component-docs`, `write-stories`, `test-stories`, `ui-review`, `storybook-setup`) and the Storybook section it added to `CLAUDE.md`. Removed the generated demo stories, the duplicate `.agents/` skills copy, the init debug log and `AGENTS.md`.

Also pruned skills we don't need from ADR 0003: office-document, art/brand/Slack, React Native, Vercel deploy, ticket/spec/wayfinding (`to-tickets`, `triage`, `to-spec`, etc.), course and writing-style skills, and the MongoDB stream-processing and QE-sizing skills.

## Alternatives considered
Leaving the demo stories as reference: rejected as dead code.

## Consequences
`npm run storybook` serves on :6006; every UI change needs stories. `skills-lock.json` tracks the Storybook skill versions. Lint ignores `.claude/` and `storybook-static/`.
