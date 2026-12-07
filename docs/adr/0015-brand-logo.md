# 0015. AirportOps logo and Storybook branding

- Status: Accepted
- Date: 2026-12-07

## Context
The product and its Storybook had no identity. Two hand-drawn marks (a paper plane on a disc, then a drawn jet and runway) were rejected as poor. The project owner supplied a reference logo: a front-on airliner over a runway fan with a striped wide wordmark.

## Decision
- The logo follows the reference layout: jet, runway fan and a striped, wide "AIRPORTOPS" wordmark, in royal blue (`#2b3a9f`) on light surfaces and white on dark ones. There is no tagline.
- The jet and runway are traced from the reference image (Potrace), so their shapes match it. Only the lettering is new: the name is set in Orbitron Black, a wide, squared, heavy face close to the reference lettering, thickened slightly and cut with the reference's stripe pattern, then converted to outlines so the SVG needs no font.
- Files in `public/brand/`: `logo-lockup` (jet, name, runway), `logo-mark` (jet alone) and `wordmark` (name alone), each with an `-on-dark` version. `src/app/icon.svg` (and `public/icon.svg`) is the white jet on a blue rounded square, for the favicon.
- `atoms/Logo` takes `variant` (`light` for light surfaces, `dark` for dark surfaces), `layout` (`lockup` or `mark`) and `size` (`md`, `lg`). The image is named "AirportOps".
- Storybook: `.storybook/manager.ts` shows the wordmark in the sidebar with a blue accent, and `.storybook/manager-head.html` sets the favicon.

## Alternatives considered
- Drawing the jet by hand: looked amateur next to the reference.
- Live text for the name: cannot reproduce the stripes and is not usable as a sidebar image.

## Consequences
- The shapes derive from a supplied reference logo. Confirm the project owner has the right to use that artwork, and do not ship the reference file itself (`public/image.png`).
- Regenerate the outlines if the name changes. Restart Storybook after editing `manager.ts`.

- The logo name deliberately uses a different face from the app headings (Saira Expanded, ADR 0014): it is a drawn wordmark, not running text, though the two are deliberately similar.
