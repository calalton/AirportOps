# 0007. Airport-operations icon library (lucide-react)

- Status: Accepted
- Date: 2026-12-03

## Context
The UI needs icons for flights, operations, baggage, safety/weather, analytics and reports.

## Decision
Use `lucide-react` (ISC licence, tree-shakeable). `src/components/atoms/Icon/icons.ts` is a curated, categorised registry (about 60 icons) with semantic names (`departure`, `control-tower`, `performance`, `report`...). `<Icon name="..."/>` is decorative by default and takes `label` to become an accessible image. `IconName` is a union type, so unknown names fail at compile time. The Storybook `Gallery` story shows every icon.

## Alternatives considered
- Material Symbols / Font Awesome: larger sets with some aviation glyphs, but heavier and less consistent; can be added to the registry later for missing icons.
- Importing lucide icons directly in components: no shared vocabulary.

## Consequences
Add icons by editing the registry only. Gaps in aviation-specific glyphs (e.g. runway, jet bridge) will need custom SVGs.
