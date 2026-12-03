# Organisms

Complex, self-contained sections built from molecules and atoms: Header, FlightBoard, GateAssignmentPanel. May receive data via props or hooks.

- One folder per component: `Name/Name.tsx`, `Name/Name.stories.tsx`, `Name/index.ts`.
- Story title: leave out; derived from path as `Components/Organisms/Name`.
- May import only from lower levels (atoms, molecules).
