---
name: adr
description: Write an Architecture Decision Record in docs/adr for a change, before committing or pushing. Use whenever a change is about to be committed/pushed or a design decision is made.
---

1. List `docs/adr/` and pick the next number.
2. Copy `docs/adr/template.md` to `docs/adr/NNNN-short-title.md` and fill every section concisely (context, decision, alternatives, consequences).
3. Add a row to the index in `docs/adr/README.md`.
4. Commit the ADR in the same commit/PR as the change and reference it in the PR description.

Skip only for trivial changes (typos, dependency bumps).
