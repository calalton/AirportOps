import { useRef, useState } from "react";
import { Button } from "../../atoms/Button";
import { Segmented } from "../../atoms/Segmented";
import { AirportField, type Airport } from "../../molecules/AirportField";
import { SelectField } from "../../molecules/SelectField";
import { TimeRangeField } from "../../molecules/TimeRangeField";

export type FlightDirection = "departures" | "arrivals";

export type FlightFilters = {
  /** IATA code of the airport being viewed. */
  airport: string | null;
  direction: FlightDirection;
  /** IATA code of the airline. */
  airline: string | null;
  terminal: string | null;
  /** 24-hour "HH:MM" window start, or empty for no limit. */
  from: string;
  /** 24-hour "HH:MM" window end, or empty for no limit. */
  to: string;
};

export const emptyFilters: FlightFilters = {
  airport: null,
  direction: "departures",
  airline: null,
  terminal: null,
  from: "",
  to: "",
};

export type FlightSearchBarProps = {
  value: FlightFilters;
  onChange: (next: FlightFilters) => void;
  /** Called with the current filters when Search is pressed or Enter is hit in a field. */
  onSearch?: (filters: FlightFilters) => void;
  airports: readonly Airport[];
  airlines: readonly { iata: string; name: string }[];
  terminals: readonly string[];
  /** `light` for a white card, `dark` for a charcoal card. */
  variant?: "dark" | "light";
  className?: string;
};

const looks = {
  light: {
    card: "bg-paper ring-1 ring-outline-faint shadow-card-light",
    clear: "text-on-light-secondary",
  },
  dark: { card: "bg-ink shadow-card-dark", clear: "text-on-dark-secondary" },
} as const;

const directions = [
  { value: "departures", label: "Departures" },
  { value: "arrivals", label: "Arrivals" },
] as const;

export function FlightSearchBar({
  value,
  onChange,
  onSearch,
  airports,
  airlines,
  terminals,
  variant = "light",
  className = "",
}: FlightSearchBarProps) {
  const set = <K extends keyof FlightFilters>(key: K, next: FlightFilters[K]) =>
    onChange({ ...value, [key]: next });
  const look = looks[variant];
  const [submitted, setSubmitted] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const dirty =
    value.airport !== null ||
    value.airline !== null ||
    value.terminal !== null ||
    value.from !== "" ||
    value.to !== "";

  return (
    <form
      ref={form}
      noValidate
      role="search"
      aria-label="Flight search"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
        if (value.airport === null) {
          form.current?.querySelector<HTMLInputElement>("input[list]")?.focus();
          return;
        }
        onSearch?.(value);
      }}
      className={`w-full space-y-3 rounded-card p-3 ${look.card} ${className}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <AirportField
          variant={variant}
          invalid={submitted && value.airport === null}
          airports={airports}
          value={value.airport}
          onChange={(code) => set("airport", code)}
          className="flex-1"
        />
        <div className="flex items-center gap-1">
          <Segmented
            variant={variant}
            label="Direction"
            options={directions}
            value={value.direction}
            onChange={(d) => set("direction", d)}
            className="flex-1"
          />
          <button
            type="button"
            disabled={!dirty}
            onClick={() => {
              setSubmitted(false);
              onChange({ ...emptyFilters, direction: value.direction });
            }}
            className={`min-h-11 cursor-pointer rounded-full px-4 font-display text-label font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-default disabled:no-underline disabled:opacity-40 ${look.clear}`}
          >
            Clear
          </button>
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto_minmax(9rem,1fr)]">
        <SelectField
          variant={variant}
          label="Airline"
          icon="plane"
          anyLabel="Any airline"
          options={airlines.map((a) => ({ value: a.iata, label: a.name }))}
          value={value.airline}
          onChange={(iata) => set("airline", iata)}
        />
        <SelectField
          variant={variant}
          label="Terminal"
          icon="terminal"
          anyLabel="Any terminal"
          options={terminals.map((t) => ({ value: t, label: `Terminal ${t}` }))}
          value={value.terminal}
          onChange={(t) => set("terminal", t)}
        />
        <div className="flex gap-3 sm:col-span-2 lg:contents">
          <TimeRangeField
            className="min-w-0 flex-1 lg:flex-none"
            variant={variant}
            from={value.from}
            to={value.to}
            onChange={(range) => onChange({ ...value, ...range })}
          />
          <Button
            type="submit"
            size="sm"
            variant={variant === "dark" ? "light" : "dark"}
            icon="search"
            className="px-5 sm:px-7 lg:w-full max-sm:gap-0"
          >
            <span className="sr-only sm:not-sr-only">Search</span>
          </Button>
        </div>
      </div>
    </form>
  );
}
