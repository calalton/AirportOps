# Atoms

Smallest reusable UI elements that can't be broken down further: Button, Input, Label, Icon, Badge. No dependencies on other components. Own no data fetching.

- One folder per component: `Name/Name.tsx`, `Name/Name.stories.tsx`, `Name/index.ts`.
- Story title: `Atoms/Name` (capitalised level), so Storybook groups by level.
- May import only from lower levels (none).
