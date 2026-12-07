# 0016. Homepage: hero, flight search and live board

- Status: Accepted
- Date: 2026-12-07

## Context
The app had a placeholder page. Staff need to start from the airport and filters, see the day at a glance and not stare at an empty screen. The layout follows a flight-search home page (dark hero, logo top-left, search form directly beneath) but only uses components we already have.

## Decision
- `src/app/page.tsx` is a Server Component: a dark (`bg-ink`) page with the `Logo` (dark variant, `priority` so it loads eagerly) as the page heading (its image name is "AirportOps"), positioned absolutely in the top-left corner so it takes no layout space, then the board. The logo uses the small size (120px wide). The board gets extra top padding below 1560px wide so it clears the logo; on wider screens the logo sits in the margin. There is no tagline: the search form is the first thing to use.
- `src/app/FlightBoard.tsx` is a small Client Component, because `FlightSearchBar` is controlled and the status summary filters. It composes existing organisms only: `FlightSearchBar`, then a two-column section with a grid of `FlightCard`s on the left and `FlightStatusSummary` on the right (it stacks below the cards on small screens). Keeping the `"use client"` boundary this small leaves the page shell on the server.
- Search applies the filters (airport as departure or arrival by direction, airline, terminal, time window) and the summary counts the matching flights. Picking a status in the summary narrows the cards further; picking it again clears it. Clear on the search bar resets the results too. A polite status line reports how many flights are shown.
- Status groups map as the summary documents: boarding and departed are in flight; scheduled and on time are scheduled.
- Data is sample data: `src/data/flights.ts` (nine flights, clearly marked as sample), `src/data/airports.ts`, and the existing airline registry (unique IATA codes, cargo removed, sorted by name). Terminals are a fixed list.
- No new components and no made-up navigation: Skyscanner-style tabs, login or locale controls were left out because we have no such components.

## Alternatives considered
- Making the whole page a Client Component: simpler, but ships the shell as client JavaScript for no reason.
- Navigating to a results route: there is no such route or feed yet.
- A bare search form: left most of the screen empty.

## Consequences
- Flights and airports are hand-written samples; replace `flights.ts` with a real feed, ideally filtering on the server by search params.
- Times are filtered by the local time at the chosen stop; overnight windows (from after to) match nothing yet, as noted in ADR 0012.

## Update: follows the device colour scheme
The page follows `prefers-color-scheme`: light shows white components on a light grey page, dark shows dark components on black. The logo swaps by CSS (`dark:`), so it never flashes. The components take their `variant` from `useColorScheme` (`matchMedia`, live), which assumes light on the server, so dark-mode devices may see a brief light first paint on load.
