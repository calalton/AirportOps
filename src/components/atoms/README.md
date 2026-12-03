# Atoms

Smallest reusable UI elements that can't be broken down further: Button, Input, Label, Icon, Badge. No dependencies on other components. Own no data fetching.

- One folder per component: `Name/Name.tsx`, `Name/Name.stories.tsx`, `Name/index.ts`.
- Story title: leave out; derived from path as `Components/Atoms/Name`.
- May import only from lower levels (none).
