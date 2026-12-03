# AirportOps

Next.js (App Router) + TypeScript + Tailwind.

## Workflow
- No tickets. Every non-trivial change ships with an ADR in `docs/adr/` (use the `adr` skill) in the same commit/PR.
- Prefer the installed skills in `.claude/skills` (tdd, react-best-practices, web-design-guidelines, frontend-design, next-*).
- Before writing Next.js code, check `node_modules/next/dist/docs/` for the installed version's conventions.
- Icons come only from the registry in `src/components/atoms/Icon/icons.ts` (`<Icon name=... />`); add new icons there, never inline SVGs.
- UI follows atomic design in `src/components/{atoms,molecules,organisms}`: atoms import nothing, molecules import atoms, organisms import atoms and molecules. Each component lives in its own folder with a story (leave `title` out; Storybook derives `Components/Atoms/Name` etc. from the path). Pages in `src/app` compose organisms.

## Git
- Never add `Co-Authored-By: Claude` lines, "Generated with Claude Code" footers, or any other AI attribution to commit messages, PR descriptions or code comments.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
