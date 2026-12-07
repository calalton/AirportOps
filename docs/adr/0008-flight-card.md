# 0008. FlightCard organism and FlightStop molecule

- Status: Accepted
- Date: 2026-12-07

## Context
We need a compact flight summary card: airline header (logo, name, "from" fare) above a departure → arrival timeline.

## Decision
- `molecules/FlightStop`: airport code, city and a `<time>` shown in the airport's own time zone (`timeZone`, formatted with `Intl.DateTimeFormat`, so "Aug 26, 8:30 PM").
- `organisms/FlightCard`: `<article>` labelled "Airline, LHR to JFK" with a sky-blue header, an optional `price` (formatted with `Intl.NumberFormat`, default USD) and an ordered list for the two stops. The timeline dots and line are decorative; "Departure"/"Arrival" are screen-reader-only labels.
- `variant="dark" | "light"` (charcoal or white card, matching the design reference) and `active` (monotone: solid charcoal outline with an offset gap, plus `aria-current`). The header is a shared sky-blue gradient with two faint decorative planes. Times use one consistent "8:30 PM" format (the reference mixed "8:30pm" and "8:30 PM").
- Logo is a `logo` slot (decorative). Stories use generic placeholder emblems, not real airline marks (the references showed British Airways and Gulf Air); supply the licensed asset in the app.
- Reference text read "form $626"; implemented as "from $626".

## Alternatives considered
One monolithic card component: rejected so `FlightStop` can be reused in itineraries and boards.

## Consequences
Times are passed as ISO strings plus an IANA zone, so the card never depends on the viewer's locale zone. Multi-leg itineraries will need a list of stops later.
