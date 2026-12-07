import { StatusRow } from "../../molecules/StatusRow";
import type { StatusTone } from "../../atoms/StatusSwatch";
import { Donut } from "./Donut";
import { LiveIndicator } from "../../atoms/LiveIndicator";

const groups = [
  { key: "inFlight", label: "In flight", tone: "accent" },
  { key: "scheduled", label: "Scheduled", tone: "strong" },
  { key: "delayed", label: "Delayed", tone: "medium" },
  { key: "landed", label: "Landed", tone: "soft" },
  { key: "cancelled", label: "Cancelled", tone: "faint" },
] as const satisfies readonly { key: string; label: string; tone: StatusTone }[];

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
  className?: string;
};

export function FlightStatusSummary({ counts, selected = null, onSelect, title = "Live Status", className = "" }: FlightStatusSummaryProps) {
  return (
    <section
      aria-labelledby="flight-status-title"
      className={`w-72 rounded-card bg-paper p-5 ring-1 ring-outline-faint shadow-card-light ${className}`}
    >
      <div className="flex items-center gap-2.5">
        <LiveIndicator />
        <h2 id="flight-status-title" className="text-base font-semibold text-ink">
          {title}
        </h2>
      </div>
      <div className="py-4">
        <Donut segments={groups.map(({ key, tone }) => ({ tone, value: counts[key] }))} dimmed={selected ? groups.filter((g) => g.key !== selected).map((g) => g.tone) : []} />
      </div>
      <ul className="divide-y divide-outline-faint">
        {groups.map(({ key, label, tone }) => (
          <StatusRow
            key={key}
            tone={tone}
            label={label}
            count={counts[key]}
            active={selected === key}
            onClick={onSelect && (() => onSelect(selected === key ? null : key))}
          />
        ))}
      </ul>
    </section>
  );
}
