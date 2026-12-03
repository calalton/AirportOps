# Molecules

Small groups of atoms working as one unit: SearchField (Label + Input + Button), FlightStatusBadge. Compose atoms only; keep state local.

- One folder per component: `Name/Name.tsx`, `Name/Name.stories.tsx`, `Name/index.ts`.
- Story title: `Molecules/Name` (capitalised level), so Storybook groups by level.
- May import only from lower levels (atoms).
