# 0008. FlightCard organism and FlightStop molecule

- Status: Accepted
- Date: 2026-12-07

## Context
We need a compact flight summary card: airline header (logo, name) above a departure → arrival timeline.

## Decision
- `molecules/FlightStop`: airport code, city and a `<time>` shown in the airport's own time zone (`timeZone`, formatted with `Intl.DateTimeFormat`, so "Aug 26, 8:30 PM").
- `organisms/FlightCard`: `<article>` labelled "Airline, LHR to JFK" with a light-blue header (logo and airline name) and an ordered list for the two stops. The timeline dots and line are decorative; "Departure"/"Arrival" are screen-reader-only labels.
- `variant="dark" | "light"` (charcoal or white card, matching the design reference) and `active` (it inverts exactly like an active Button (dark card becomes white with a dark outline, light card becomes charcoal with a white outline) and sets `aria-current`; confirmed with the project owner). The header band uses a concentric radius (`rounded-3xl`, the card's 2rem minus its 0.5rem padding) and a sky: a light-blue to white gradient with three soft white cloud puffs, the two larger ones with a faint blue-grey shadow beneath, all in one CSS class (`.sky` in `globals.css`, stacked radial gradients). The clouds are always present, have no outlines and no variants (an SVG cumulus version was tried and rejected as too literal). The card body is kept tight (`px-4 pt-4 pb-3`) with no spare margin. Times use one consistent "8:30 PM" format (the reference mixed "8:30pm" and "8:30 PM").
- Logo is a `logo` slot (decorative). Stories use generic placeholder emblems, not real airline marks (the references showed British Airways and Gulf Air); supply the licensed asset in the app.
- Under the airline name: flight number and a status (`scheduled`, `on-time`, `delayed`, `boarding`, `departed`, `landed`, `cancelled`) shown as an icon and words in the same muted tone as the flight number (no status colours, so the card stays monotone); `delayMinutes` adds "Delayed 25 min".
- Each stop can show `terminal` and `gate`. A delay passes `estimatedAt`: the scheduled time is struck through and the estimate shown beside it (time only when it is the same day). `cancelled` strikes the times through and ignores estimates; the card sets this from `status`.
- Fares are deliberately not shown: the card is for seeing which airlines depart from or arrive at an airport, not for booking. (The first reference showed "from $626"; dropped at the owner's request.)

## Alternatives considered
One monolithic card component: rejected so `FlightStop` can be reused in itineraries and boards.

## Consequences
Times are passed as ISO strings plus an IANA zone, so the card never depends on the viewer's locale zone. Multi-leg itineraries will need a list of stops later.
