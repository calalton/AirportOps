# 0009. Airline logo registry and AirlineLogo atom

- Status: Proposed
- Date: 2026-12-07

## Context
Flight UI needs real airline logos by IATA code. No free dataset covers every airline; the best open one is soaring-symbols.

## Decision
- Vendor 184 airlines from `soaring-symbols` into `public/airlines/<slug>/{icon,logo}.svg` (about 2 MB), with its disclaimer copied to `public/airlines/NOTICE.md`.
- `src/data/airlines.ts` is the registry: name, IATA/ICAO, brand colour, which files exist, `getAirline(iata)` and `airlineLogoUrl()`. Generated from the project's `airlines.json` (MIT).
- `atoms/AirlineLogo` renders by IATA code (icon or full logo), decorative unless `label` is given, with a neutral code badge for unknown airlines. `FlightCard` takes it through its `logo` slot.
- Removed the decorative plane icons from the FlightCard header.

## Alternatives considered
- Airhex (commercial, about 900-2,000 logos with SVG/PNG): broader and licensed, but paid.
- Hot-linking a CDN: adds a runtime dependency and still carries the same trademark question.

## Consequences
**Licence risk:** the SVGs are trademarks of their owners and soaring-symbols grants no licence to use them; the project says identification use (such as next to a flight) is often allowed (nominative use) but varies by country and use. Review each owner's brand guidelines before commercial use, and think before publishing them in a public repository. Status stays Proposed until that is decided. Coverage is 184 airlines, and 147 have a square icon; add more by regenerating from upstream.
