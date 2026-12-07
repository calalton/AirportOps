import type { ReactNode } from "react";
import { Icon, type IconName } from "../../atoms/Icon";
import { FlightStop, type FlightStopProps } from "../../molecules/FlightStop";

export type FlightStatus =
  | "scheduled"
  | "on-time"
  | "delayed"
  | "boarding"
  | "departed"
  | "landed"
  | "cancelled";

const statuses: Record<FlightStatus, { label: string; icon: IconName }> = {
  scheduled: { label: "Scheduled", icon: "clock" },
  "on-time": { label: "On time", icon: "success" },
  delayed: { label: "Delayed", icon: "delay" },
  boarding: { label: "Boarding", icon: "gate" },
  departed: { label: "Departed", icon: "departure" },
  landed: { label: "Landed", icon: "arrival" },
  cancelled: { label: "Cancelled", icon: "error" },
};

export type FlightCardProps = {
  airline: string;
  /** Logo shown in the header, e.g. an `<img>` or `<svg>`. Decorative: the airline name is the label. */
  logo?: ReactNode;
  departure: Omit<FlightStopProps, "className" | "variant">;
  arrival: Omit<FlightStopProps, "className" | "variant">;
  /** Flight number shown under the airline name, e.g. "BA 117". */
  flightNumber?: string;
  status?: FlightStatus;
  /** Minutes late, shown with `delayed`, e.g. "Delayed 25 min". */
  delayMinutes?: number;
  /** `dark` is a charcoal card, `light` a white card. */
  variant?: "dark" | "light";
  /** Marks the selected card: it inverts exactly like an active Button and sets `aria-current`. */
  active?: boolean;
  className?: string;
};

const looks = {
  dark: {
    card: "bg-ink shadow-card-dark",
    dot: "bg-dot-dark",
    line: "bg-line-dark",
    rest: "",
    active: "",
  },
  light: {
    card: "bg-paper shadow-card-light",
    dot: "bg-timeline-light",
    line: "bg-timeline-light",
    rest: "ring-1 ring-outline-faint",
    active: "ring-1 ring-outline-on-light",
  },
} as const;

const inverse = { dark: "light", light: "dark" } as const;

export function FlightCard({
  airline,
  logo,
  flightNumber,
  status,
  delayMinutes,
  departure,
  arrival,
  variant = "dark",
  active = false,
  className = "",
}: FlightCardProps) {
  const appearance = active ? inverse[variant] : variant;
  const look = looks[appearance];
  const state = status ? statuses[status] : undefined;
  const statusText =
    state &&
    (status === "delayed" && delayMinutes
      ? `${state.label} ${delayMinutes} min`
      : state.label);
  const cancelled = status === "cancelled";
  const fill =
    active && appearance === "dark"
      ? "bg-charcoal ring-1 ring-outline-on-dark shadow-card-dark"
      : look.card;
  const outline = active
    ? appearance === "dark"
      ? ""
      : look.active
    : look.rest;
  return (
    <article
      aria-label={`${airline}, ${departure.code} to ${arrival.code}`}
      aria-current={active || undefined}
      className={`w-72 rounded-card p-2 transition-[background-color,box-shadow] duration-(--duration-press) ${fill} ${outline} ${className}`}
    >
      <header className="relative flex items-center gap-4 overflow-hidden rounded-card-inner sky px-4 py-3 text-ink">
        {logo && (
          // Fixed height, artwork width (max 3rem): a wide mark cannot push the name along.
          <span
            aria-hidden="true"
            className={`relative flex shrink-0 items-center [&>*]:h-full! [&>*]:w-auto! [&>*]:max-w-12! ${state || flightNumber ? "h-8" : "h-6"}`}
          >
            {logo}
          </span>
        )}
        <div className="relative min-w-0">
          <h3 className="truncate text-lg font-semibold leading-tight">
            {airline}
          </h3>
          {(flightNumber || state) && (
            <p className="mt-0.5 flex items-center gap-2 text-sm text-on-sky-muted">
              {flightNumber && <span>{flightNumber}</span>}
              {state && (
                <span className="inline-flex items-center gap-1 whitespace-nowrap font-semibold">
                  <Icon name={state.icon} size={12} />
                  {statusText}
                </span>
              )}
            </p>
          )}
        </div>
      </header>

      <ol className="px-4 pb-3 pt-4">
        {[
          { label: "Departure", stop: departure },
          { label: "Arrival", stop: arrival },
        ].map(({ label, stop }, i) => (
          <li key={label} className={`relative pl-6 ${i === 0 ? "pb-4" : ""}`}>
            <span
              aria-hidden="true"
              className={`absolute left-0 top-[0.7rem] size-1.5 rounded-full ${look.dot}`}
            />
            {i === 0 && (
              <span
                aria-hidden="true"
                className={`absolute left-[calc(0.1875rem-0.5px)] top-[0.9rem] h-[calc(100%+0.1rem)] w-px ${look.line}`}
              />
            )}
            <span className="sr-only">{label}</span>
            <FlightStop {...stop} cancelled={cancelled} variant={appearance} />
          </li>
        ))}
      </ol>
    </article>
  );
}
