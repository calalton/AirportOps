# 0010. Colour tokens and the Foundations/Colours page

- Status: Accepted
- Date: 2026-12-07

## Context
Button, FlightCard and friends hard-coded hex values and Tailwind neutrals, so the same colour was repeated and could drift (for example the same neutral appeared under several names).

## Decision
- Colours are tokens in a `@theme static` block in `src/app/globals.css` (`ink`, `paper`, `charcoal`, `on-dark-muted`, `outline-subtle`, `focus`, `sky-top` and so on), used as Tailwind classes (`bg-ink`, `text-on-dark-muted`, `ring-outline-subtle`). `static` emits every variable so tooling can read them.
- `src/foundations/colors.ts` lists each token's name and usage, plus text/background pairs to check.
- Storybook page **Foundations / Colours** (`src/foundations/Colours.stories.tsx`) reads the live values from the browser and shows every swatch, its variable, its value, where it is used, and the WCAG contrast of each pairing (all pass).

## Alternatives considered
A TypeScript token file as the source of truth: rejected because Tailwind needs the values in CSS, and the page can read CSS directly.

## Consequences
Change a colour once in `globals.css`. When adding a token, also add it to `colors.ts` so it appears on the page. Shadows, radii, easing and duration are tokens in the same block (`shadow-card-dark`, `rounded-card`, `ease-press`, `--duration-press`): any value used more than once becomes a token.
