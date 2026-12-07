import type { ReactNode } from "react";
import { Icon } from "../../atoms/Icon";
import { FlightStop, type FlightStopProps } from "../../molecules/FlightStop";

export type FlightCardProps = {
  airline: string;
  /** Logo shown in the header, e.g. an `<img>` or `<svg>`. Decorative: the airline name is the label. */
  logo?: ReactNode;
  /** Lowest fare. Omit to hide the price line. */
  price?: number;
  currency?: string;
  departure: Omit<FlightStopProps, "className" | "variant">;
  arrival: Omit<FlightStopProps, "className" | "variant">;
  /** `dark` is a charcoal card, `light` a white card. */
  variant?: "dark" | "light";
  /** Marks the selected card with a solid outline and `aria-current`. */
  active?: boolean;
  className?: string;
};

const formatPrice = (price: number, currency: string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(price);

// What differs per variant; layout and the sky header are shared.
const surfaces = {
  dark: {
    card: "bg-[#1a1a1a] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.4)]",
    dot: "bg-neutral-500",
    line: "bg-neutral-600",
    active: "ring-2 ring-[#1a1a1a] ring-offset-2 ring-offset-neutral-100",
  },
  light: {
    card: "bg-white shadow-[0_8px_28px_-8px_rgba(0,0,0,0.18)] ring-1 ring-black/5",
    dot: "bg-neutral-300",
    line: "bg-neutral-300",
    active: "ring-2 ring-[#1a1a1a] ring-offset-2 ring-offset-neutral-100",
  },
} as const;

export function FlightCard({
  airline,
  logo,
  price,
  currency = "USD",
  departure,
  arrival,
  variant = "dark",
  active = false,
  className = "",
}: FlightCardProps) {
  const s = surfaces[variant];
  return (
    <article
      aria-label={`${airline}, ${departure.code} to ${arrival.code}`}
      aria-current={active || undefined}
      className={`w-72 rounded-[2rem] p-2 transition-shadow duration-150 ${s.card} ${active ? s.active : ""} ${className}`}
    >
      <header className="relative flex items-center gap-4 overflow-hidden rounded-3xl bg-[radial-gradient(45%_80%_at_88%_0%,rgba(255,255,255,0.8),transparent),radial-gradient(40%_60%_at_30%_105%,rgba(255,255,255,0.65),transparent),radial-gradient(35%_55%_at_60%_20%,rgba(255,255,255,0.35),transparent),linear-gradient(180deg,#aed6ee,#d3e8f4)] px-4 py-3 text-neutral-900">
        {logo && (
          <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center">
            {logo}
          </span>
        )}
        <div className="min-w-0">
          <h3 className="truncate text-lg font-semibold leading-tight">{airline}</h3>
          {price !== undefined && <p className="text-sm text-neutral-600">from {formatPrice(price, currency)}</p>}
        </div>
        <Icon name="plane" size={12} className="absolute right-4 top-2.5 rotate-[-20deg] text-neutral-500/70" />
        <Icon name="plane" size={10} className="absolute right-12 top-1.5 rotate-[-35deg] text-neutral-500/40" />
      </header>

      <ol className="px-5 pb-5 pt-5">
        {[
          { label: "Departure", stop: departure },
          { label: "Arrival", stop: arrival },
        ].map(({ label, stop }, i) => (
          <li key={label} className={`relative pl-6 ${i === 0 ? "pb-6" : ""}`}>
            <span aria-hidden="true" className={`absolute left-0 top-[0.7rem] size-1.5 rounded-full ${s.dot}`} />
            {i === 0 && (
              <span
                aria-hidden="true"
                className={`absolute left-[calc(0.1875rem-0.5px)] top-[0.9rem] h-[calc(100%+0.1rem)] w-px ${s.line}`}
              />
            )}
            <span className="sr-only">{label}</span>
            <FlightStop {...stop} variant={variant} />
          </li>
        ))}
      </ol>
    </article>
  );
}
