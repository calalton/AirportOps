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

## Stories
- One story per distinct visual state (e.g. dark, light, active, delayed, cancelled). Do not add stories for edge cases, single props reachable through controls, or assertions; put assertions in the `play` function of the story they belong to.

## Comments
- Don't add comments that restate the code, label obvious sections, or narrate a change. Only comment the non-obvious *why* (a workaround, a constraint, a trade-off). Prop JSDoc stays: Storybook shows it as docs.

## Tokens
- Any value used in more than one place (colour, shadow, radius, duration, easing, spacing) is a token in the `@theme static` block of `src/app/globals.css`, used by its Tailwind class (`shadow-card-dark`, `rounded-card`, `ease-press`, `duration-(--duration-press)`). Never repeat the raw value inline.
- Reuse an existing token before adding one. When two tokens would share a value, make one reference the other (`var(--color-neutral-500)`).
- A new colour token must also be listed in `src/foundations/colors.ts` so it shows on the Foundations/Colours page.

## Light and dark mode
- Every component that has its own colours takes `variant?: "light" | "dark"` (default `light`) and ships a story for each (`Light`, `Dark`, with the story's decorator giving it a contrasting backdrop). Colours come from tokens: add a `-on-dark` token rather than reusing a light one. A component with no surface-dependent colour (a single accent dot) needs no variant.
- Set `color-scheme` (`scheme-light` / `scheme-dark`) on anything with native controls, so pickers, selects and scrollbars match.

## Accessibility
- Every interactive element is reachable by keyboard in a sensible order, has a visible focus ring (`focus-visible:outline-2 outline-offset-2 outline-focus`, never `outline-none` without a replacement), and an accessible name (visible label, `aria-label`, or `aria-labelledby`).
- Prefer native elements (`button`, `select`, `input`, radio groups) over ARIA on a `div`. Expose state with `aria-pressed`, `aria-current`, `aria-busy`, `aria-disabled`; mark decorative graphics `aria-hidden`.
- Touch targets are at least 44px (`min-h-11`).
- Use the CSS accessibility features every time: `motion-reduce:` on every transition and animation, `forced-colors:` fallbacks for anything shown only by background or shadow (selected, pressed, borders), `:focus-visible` (not `:focus`) for focus styling, and text contrast of at least 4.5:1 (3:1 for large text and UI shapes).
- A play function's focus rings must not flash in the canvas: wrap every `play` in `testOnly(...)` from `.storybook/testOnly.ts` so it runs in the test run only.
