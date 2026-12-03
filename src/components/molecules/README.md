# Molecules

Small groups of atoms working as one unit: SearchField (Label + Input + Button), FlightStatusBadge. Compose atoms only; keep state local.

- One folder per component: `Name/Name.tsx`, `Name/Name.stories.tsx`, `Name/index.ts`.
- Story title: leave out; derived from path as `Components/Molecules/Name`.
- May import only from lower levels (atoms).
