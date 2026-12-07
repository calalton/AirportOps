# 0012. FlightSearchBar organism

- Status: Accepted
- Date: 2026-12-07

## Context
Operations staff need to narrow the flight list quickly: pick the airport, departures or arrivals, then filter by airline, time window and terminal. The model is a flight-search bar, but for day-to-day airport operations: no dates, passengers or prices, and results can update as filters change or on Search.

## Decision
- `organisms/FlightSearchBar` is a controlled `<form role="search">`: the parent owns `value` (`FlightFilters`) and receives the whole next value through `onChange`. It does not filter anything itself; it only produces the filter state, which pairs with the `FlightStatusSummary` selection later.
- Filters: `airport` (IATA code), `direction` (departures or arrivals), `airline` (IATA code), `terminal`, and a `from`/`to` time-of-day window (one `TimeRangeField`) as 24-hour `HH:MM`. `emptyFilters` is the starting value. Options are passed in (`airports`, `airlines`, `terminals`), so the bar works with any data source; the existing airline registry fits `airlines` directly.
- A Search button submits the form (so Enter in any field works too) and calls `onSearch(filters)`. `onChange` still fires on every edit, so a consumer can filter live, run the search only on submit, or both.
- "Clear" sits beside the direction switch and is disabled until something is set, so the layout never shifts. It keeps the direction, since that is a view choice, not a filter.
- Layout is two dense rows with no dead space: airport, direction and Clear on top; airline, terminal, a single time-window field (from and to together) and the Search button below. `Button` gained `size="sm"` so Search matches the field height.
- Built from small reusable parts: `Field` atom (labelled shell with icon and trailing slots, plus the shared `fieldControl` class), `Segmented` atom (a native radio group for departures/arrivals), and `SelectField`, `TimeRangeField` and `AirportField` molecules. Native `<select>` and `<input type="time">` are used on purpose: they are accessible, keyboard friendly and work well on the phones and tablets staff carry.
- `AirportField` is a text input with a native `<datalist>` for suggestions. Typing a code ("jfk") or choosing a suggestion sets the airport; clearing the text clears it.
- The field radius is the `--radius-field` token and the new `chevron-down` icon is in the registry.

## Alternatives considered
- A custom combobox with a popover list: nicer, but a lot of accessibility work for an initial version. The datalist can be replaced later behind the same props.
- A Button pair for departures/arrivals: our Button is a large pill; a segmented control is the standard pattern for a two-way view switch.
- Date and passenger fields: out of scope for operations use.

## Consequences
- Datalist styling and behaviour vary by browser (the suggestion list is native).
- Overnight windows (from 22:00 to 02:00) are not special-cased yet; the consumer decides how `from` and `to` are applied.
