export type FlightStopProps = {
  /** Airport code, e.g. "LHR". */
  code: string;
  /** City name, e.g. "London". */
  city: string;
  /** Scheduled ISO 8601 timestamp of the departure or arrival. */
  at: string;
  /** Estimated ISO 8601 timestamp when it differs from the schedule (a delay or an early arrival). */
  estimatedAt?: string;
  /** IANA time zone of the airport, so times show as local. Defaults to UTC. */
  timeZone?: string;
  terminal?: string;
  gate?: string;
  /** Strikes the time through; the flight is not operating. */
  cancelled?: boolean;
  /** Surface the stop sits on: `dark` gives light text, `light` gives dark text. */
  variant?: "dark" | "light";
  className?: string;
};

const text = {
  dark: {
    code: "text-paper",
    city: "text-on-dark-secondary",
    time: "text-on-dark-muted",
    strong: "text-paper",
  },
  light: {
    code: "text-ink",
    city: "text-on-light-secondary",
    time: "text-on-light-muted",
    strong: "text-ink",
  },
} as const;

const part = (
  parts: Intl.DateTimeFormatPart[],
  type: Intl.DateTimeFormatPartTypes,
) => parts.find((p) => p.type === type)?.value ?? "";

/**
 * "Aug 26, 8:30 PM", or just "8:30 PM" with `timeOnly`. Built from parts so the result is the same in
 * every browser (some insert " at " between the date and the time).
 */
export function formatStopTime(at: string, timeZone = "UTC", timeOnly = false) {
  const parts = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone,
  }).formatToParts(new Date(at));
  const time = `${part(parts, "hour")}:${part(parts, "minute")} ${part(parts, "dayPeriod").toUpperCase()}`;
  return timeOnly
    ? time
    : `${part(parts, "month")} ${part(parts, "day")}, ${time}`;
}

const sameDay = (a: string, b: string, timeZone = "UTC") =>
  formatStopTime(a, timeZone).split(",")[0] ===
  formatStopTime(b, timeZone).split(",")[0];

export function FlightStop({
  code,
  city,
  at,
  estimatedAt,
  timeZone,
  terminal,
  gate,
  cancelled = false,
  variant = "dark",
  className = "",
}: FlightStopProps) {
  const t = text[variant];
  const changed = !cancelled && estimatedAt !== undefined && estimatedAt !== at;
  const where = [terminal && `Terminal ${terminal}`, gate && `Gate ${gate}`]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className={`min-w-0 ${className}`}>
      <p className={`font-display text-subtitle font-semibold ${t.code}`}>{code}</p>
      <p className={`truncate text-title ${t.city}`}>{city}</p>
      <p
        className={`mt-1 flex flex-wrap items-baseline gap-x-2 text-label tabular-nums ${t.time}`}
      >
        <time
          dateTime={at}
          className={cancelled || changed ? "line-through" : undefined}
        >
          {formatStopTime(at, timeZone)}
        </time>
        {changed && (
          <>
            <span className="sr-only">Estimated</span>
            <time
              dateTime={estimatedAt}
              className={`font-bold ${t.strong}`}
            >
              {formatStopTime(
                estimatedAt,
                timeZone,
                sameDay(at, estimatedAt, timeZone),
              )}
            </time>
          </>
        )}
      </p>
      {where && <p className={`mt-0.5 text-label ${t.time}`}>{where}</p>}
    </div>
  );
}
