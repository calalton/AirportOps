# 0006. Add Button atom

- Status: Accepted
- Date: 2026-12-03

## Context
We need a primary call-to-action button (reference: dark pill labelled "Choose Seats" with a soft shadow) that can show text, an icon, or both, in dark and light themes.

## Decision
`src/components/atoms/Button`: a native `<button>` styled with Tailwind, accepting all native props.
- `children`: the text label.
- `icon`: an `IconName` from the icon registry (ADR 0007), placed with `iconPosition="start" | "end"`.
- Types enforce content: text (optional icon), or icon only with a required `aria-label`.
- `variant="dark" | "light"` (default dark): `dark` for light surfaces, `light` (white, hairline ring) for dark surfaces. There is no separate gradient variant.
- `active`: marks the current item (header tab, nav link, toggle) with a simple monotone inversion: a `dark` button turns white with a hairline ring, a `light` button turns charcoal. No colour or animation; sets `aria-current="page"` on links, `aria-selected` for `role="tab"`, otherwise `aria-pressed`. Earlier gradient and indigo treatments were dropped as too busy.
- Motion follows Emil Kowalski's guidance (see his skills): the only motion is press feedback, `scale(0.97)` on `:active`, with a 150ms strong ease-out (`cubic-bezier(0.23,1,0.32,1)`) on transform and colour only (never `transition: all`). Disabled under `prefers-reduced-motion`.
- Polymorphic: with `href` it renders a link (Next `<Link>` for internal paths, plain `<a>` for external URLs, `target="_blank"` gets `rel="noopener noreferrer"`); otherwise a real `<button>`. Links support `disabled`/`loading` through `aria-disabled`, `tabIndex=-1` and a blocked click.
- Accessibility: native `<button>` (Enter/Space work), `cursor-pointer`, blue `focus-visible` ring (keyboard only), decorative icons hidden from assistive tech, icon-only requires `aria-label`, 44px+ touch target, `forced-colors` border, `motion-reduce` support. `loading` sets `aria-busy` + `aria-disabled`, shows a spinner, blocks clicks but stays focusable. `disabled` uses the native attribute (not focusable, `not-allowed` cursor).
- Verified with axe-core on every story (no violations) and a keyboard story (Tab, Enter, Space).

## Alternatives considered
- Passing raw SVG children for icons: no shared set, inconsistent sizing.
- Following OS dark mode automatically: not chosen; the variant is explicit so a surface decides the button, not the OS. Can add `variant="auto"` later.

## Consequences
Hover/active/focus-visible/disabled states are built in. Sizes beyond the single large pill are deferred until a design needs them.
