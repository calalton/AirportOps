# 0014. Typography: Fredoka and Nunito with a size scale

- Status: Accepted
- Date: 2026-12-07

## Context
Components used default system fonts and raw Tailwind sizes. The product wants a friendly, rounded airport and aviation feel. A first try with angular, technical faces (Chakra Petch, B612) felt too robotic and was dropped.

## Decision
- Two families, loaded with `next/font/google` in `src/app/fonts.ts` (self-hosted, no layout shift) and exposed as the `--font-display` and `--font-sans` tokens, so Tailwind's `font-display` and `font-sans` work. `font-sans` is the page default.
- Display, Fredoka: bubbly and rounded, for titles, buttons, field values and airport or airline codes. Variable weight 300 to 700. It has no italic design, so the browser slants it when `italic` is used.
- Text, Nunito: rounded with true italics and weights 200 to 1000, for body copy, labels, city names, times, flight numbers and counts. Numbers that must line up use `tabular-nums`; there is no separate monospace family.
- A named size scale in `@theme static`: `text-display`, `headline`, `title`, `subtitle`, `body`, `label`, `caption`, each with a line height. Components use these instead of `text-sm`, `text-xl` and so on.
- `src/foundations/typography.ts` lists the families, weights and sizes, and the Foundations/Typography page shows every weight, its italic and each size. Storybook loads the same fonts through `.storybook/preview.tsx`.

## Alternatives considered
- Chakra Petch with B612 and B612 Mono: legible and genuinely aviation, but too angular and robotic for the brand.
- Baloo 2 or Rubik: similar feel; Baloo has no italics and Rubik is less bubbly.
- One family only: simpler, but loses the playful display voice.

## Consequences
- Fonts download from Google at build time, so builds need network access (or switch to `next/font/local`).
- Italic display text is a synthesised slant, so use it sparingly.
