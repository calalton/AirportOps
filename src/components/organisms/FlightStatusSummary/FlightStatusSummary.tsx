import { StatusRow } from "../../molecules/StatusRow";
import type { StatusTone } from "../../atoms/StatusSwatch";
import { useId } from "react";
import { Donut } from "./Donut";
import { LiveIndicator } from "../../atoms/LiveIndicator";

const groups = [
  { key: "inFlight", label: "In flight", tone: "accent" },
  { key: "scheduled", label: "Scheduled", tone: "strong" },
  { key: "delayed", label: "Delayed", tone: "medium" },
  { key: "landed", label: "Landed", tone: "soft" },
  { key: "cancelled", label: "Cancelled", tone: "faint" },
] as const satisfies readonly {
  key: string;
  label: string;
  tone: StatusTone;
}[];

export type FlightStatusKey = (typeof groups)[number]["key"];
export type FlightStatusCounts = Record<FlightStatusKey, number>;

export type FlightStatusSummaryProps = {
  /** Flights per status group. In flight covers boarding and departed; scheduled covers scheduled and on time. */
  counts: FlightStatusCounts;
  /** The selected status group, or `null` for none. Other groups dim in the chart. */
  selected?: FlightStatusKey | null;
  /** Called with the clicked group, or `null` when the selected group is clicked again. Makes the legend rows toggle buttons. */
  onSelect?: (status: FlightStatusKey | null) => void;
  title?: string;
  /** `light` for a white card, `dark` for a charcoal card. */
  variant?: "dark" | "light";
  className?: string;
};

const looks = {
  light: {
    card: "bg-paper ring-1 ring-outline-faint shadow-card-light",
    title: "text-ink",
    muted: "text-on-light-secondary",
  },
  dark: {
    card: "bg-ink shadow-card-dark",
    title: "text-paper",
    muted: "text-on-dark-secondary",
  },
} as const;

export function FlightStatusSummary({
  counts,
  selected = null,
  onSelect,
  title = "Live Status",
  variant = "light",
  className = "",
}: FlightStatusSummaryProps) {
  const titleId = useId();
  const look = looks[variant];
  const chosen = groups.find((g) => g.key === selected);
  const total = groups.reduce((sum, g) => sum + counts[g.key], 0);
  const centre = chosen
    ? { value: counts[chosen.key], label: chosen.label }
    : { value: total, label: total === 1 ? "flight" : "flights" };
  return (
    <section
      aria-labelledby={titleId}
      className={`w-72 rounded-card p-5 ${look.card} ${className}`}
    >
      <div className="flex items-center gap-2.5">
        <LiveIndicator />
        <h2 id={titleId} className={`font-display text-subtitle font-semibold ${look.title}`}>
          {title}
        </h2>
      </div>
      <div className="relative py-4">
        <Donut
          variant={variant}
          segments={groups.map(({ key, tone }) => ({
            tone,
            value: counts[key],
          }))}
          dimmed={
            selected
              ? groups.filter((g) => g.key !== selected).map((g) => g.tone)
              : []
          }
        />
        <p
          role="status"
          className="absolute inset-0 flex flex-col items-center justify-center text-center"
        >
          <span
            className={`font-display text-display font-semibold tabular-nums leading-none ${look.title}`}
          >
            {centre.value}
          </span>
          <span className={`mt-1 text-label ${look.muted}`}>
            {centre.label}
          </span>
        </p>
      </div>
      <ul className="divide-y divide-outline-faint">
        {groups.map(({ key, label, tone }) => (
          <StatusRow
            key={key}
            tone={tone}
            variant={variant}
            label={label}
            count={counts[key]}
            active={selected === key}
            onClick={
              onSelect && (() => onSelect(selected === key ? null : key))
            }
          />
        ))}
      </ul>
    </section>
  );
}
