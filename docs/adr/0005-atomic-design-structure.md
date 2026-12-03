# 0005. Organise components with atomic design

- Status: Accepted
- Date: 2026-12-03

## Context
We need a predictable place for UI components and a clear dependency direction as the app grows.

## Decision
Components live in `src/components/atoms`, `molecules` and `organisms`. Atoms import nothing from the app; molecules import atoms; organisms import atoms and molecules; pages in `src/app` compose organisms. Each component has its own folder with its story. Story titles come from the file path (`Components/Atoms/Name`) and Storybook sorts them Atoms → Molecules → Organisms.

## Alternatives considered
Feature-based folders (by domain): may be added later for organisms/data logic; not chosen now to keep the UI layer simple.
Templates level: omitted; Next.js layouts and pages fill that role.

## Consequences
Clear import rules reviewers can enforce. Some components will be borderline between levels; pick the lower level when unsure.
