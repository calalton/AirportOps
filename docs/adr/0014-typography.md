# 0014. Typography: Saira Expanded and Barlow with a size scale

- Status: Accepted
- Date: 2026-12-07

## Context
Components used default system fonts and raw Tailwind sizes. The product wants an airport signage feel that matches the wide, squared, heavy lettering of the logo. Earlier tries (angular Chakra Petch with B612, then bubbly Fredoka with Nunito) were dropped: the first was too robotic, the second no longer matched the logo.

## Decision
- Two families, loaded with `next/font/google` in `src/app/fonts.ts` (self-hosted, no layout shift) and exposed as the `--font-display` and `--font-sans` tokens, so Tailwind's `font-display` and `font-sans` work. `font-sans` is the page default.
- Display, Saira on its width axis: the `font-display` utility sets `font-stretch: 125%` (a `@utility` in `globals.css`), giving Saira Expanded, a wide, squared face close to the logo lettering. For titles, buttons, field values and airport or airline codes. True italics, weights 100 to 900.
- Text, Barlow: a signage-style grotesque for body copy, labels, city names, times, flight numbers and counts, with true italics (weights 400 to 700). Numbers that must line up use `tabular-nums`; there is no monospace family.
- A named size scale in `@theme static`: `text-display`, `headline`, `title`, `subtitle`, `body`, `label`, `caption`, each with a line height. Components use these instead of `text-sm`, `text-xl` and so on.
- `src/foundations/typography.ts` lists the families, weights and sizes, and the Foundations/Typography page shows every weight, its italic and each size. Storybook loads the same fonts through `.storybook/preview.tsx`.

## Alternatives considered
- Orbitron for the display face: closest to the logo, but it has no italic and is hard to read at button sizes.
- Saira for the text face too: one family is simpler, but Barlow reads better in running text.
- Fredoka and Nunito (the previous choice): friendly, but unrelated to the logo.

## Consequences
- Fonts download from Google at build time, so builds need network access (or switch to `next/font/local`).
- The expanded display cut is about a quarter wider than normal text, so check widths when adding display text to tight layouts.
