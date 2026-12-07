export type FlightStopProps = {
  /** Airport code, e.g. "LHR". */
  code: string;
  /** City name, e.g. "London". */
  city: string;
  /** ISO 8601 timestamp of the departure or arrival. */
  at: string;
  /** IANA time zone of the airport, so the time shows as local. Defaults to UTC. */
  timeZone?: string;
  /** Surface the stop sits on: `dark` gives light text, `light` gives dark text. */
  variant?: "dark" | "light";
  className?: string;
};

const text = {
  dark: { code: "text-white", city: "text-neutral-200", time: "text-neutral-400" },
  light: { code: "text-[#1a1a1a]", city: "text-neutral-700", time: "text-neutral-500" },
} as const;

export function formatStopTime(at: string, timeZone = "UTC") {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone,
  }).format(new Date(at));
}

export function FlightStop({ code, city, at, timeZone, variant = "dark", className = "" }: FlightStopProps) {
  const t = text[variant];
  return (
    <div className={`min-w-0 ${className}`}>
      <p className={`text-lg font-semibold leading-tight ${t.code}`}>{code}</p>
      <p className={`truncate text-xl leading-snug ${t.city}`}>{city}</p>
      <time dateTime={at} className={`mt-1 block text-sm ${t.time}`}>
        {formatStopTime(at, timeZone)}
      </time>
    </div>
  );
}
