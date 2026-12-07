# 0011. FlightStatusSummary organism

- Status: Accepted
- Date: 2026-12-07

## Context
The flight card shows one flight's status. We also want an at-a-glance summary of how many flights are in each status, like a "Live Status" donut with a legend. The app style is monotone, so status groups cannot rely on colour.

## Decision
- `organisms/FlightStatusSummary`: a card with a title, a donut chart and a legend. It takes `counts` for five groups: in flight (boarding, departed), scheduled (scheduled, on time), delayed, landed and cancelled.
- The legend rows are toggle buttons when `onSelect` is passed (`aria-pressed`; the selected row inverts to charcoal like an active light Button, and clicking it again clears the selection). The component is controlled: the parent owns `selected` (a `FlightStatusKey` or `null`), so it can drive a flight list filter later. The other segments dim in the chart. Without `onSelect` the rows are plain, non-interactive text.
- Groups are told apart by tone, not hatching: a sky-blue accent (echoing the flight card header), then ink and three greys of decreasing weight (`--color-chart-accent`, `strong`, `medium`, `soft`, `faint`). The legend row (the `StatusRow` molecule) pairs a `StatusSwatch` dot with the label and count, so colour is never the only signal. Hatched, patterned and fluid fills were tried and dropped as busy and rubbish-looking.
- The chart is a donut of softly rounded flat segments with a small gap between them, in the status tones. Every segment has a minimum sweep (22°) so a small share keeps its rounded ends; the legend carries the exact counts. Unselected segments dim when a row is selected. A ring-per-status chart was tried and rejected.
- A pulsing dot (`LiveIndicator` atom, accent colour, `role="img"` labelled "Live", animation off under `prefers-reduced-motion`) sits before the title to show the data is live.
- Segment geometry comes from `d3-shape` (`arc` with `cornerRadius`).
- The chart is SVG in `Donut.tsx`, not a full chart library (those do not give per-segment pattern fills this simply). It is `aria-hidden`; the legend list carries the numbers for assistive technology.
- The chart colour tokens are listed on the Foundations/Colours page.
- One story per component: no dark variant yet, since the card has only been needed on light surfaces.

## Alternatives considered
- Hatched patterns: tried several families (hatching, waves, blobs, shaded) and none looked good.
- A chart library (Recharts and similar): heavier, and pattern fills need custom defs anyway.
- One count per `FlightStatus` (seven segments): too many patterns to tell apart; grouped statuses read better.

## Consequences
- The five groups are fixed. Adding a group means a new tone token.
- A dark variant would need its own chart tokens.

## Update: count in the donut
The donut centre shows the total flights (or the selected group's count and name), as a polite live status. The page no longer needs a separate count line.
