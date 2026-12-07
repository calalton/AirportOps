import Image from "next/image";
import { airlineLogoUrl, getAirline } from "../../../data/airlines";

export type AirlineLogoProps = {
  /** IATA code, e.g. "BA". Unknown codes render a neutral code badge. */
  iata: string;
  /** `icon` is the square symbol (falls back to the logo); `logo` is the full mark. */
  kind?: "icon" | "logo";
  /** Rendered height in px. Width follows the artwork for `logo`. */
  size?: number;
  /** Accessible name. Omit when the airline name is shown next to it (decorative). */
  label?: string;
  className?: string;
};

export function AirlineLogo({
  iata,
  kind = "icon",
  size = 48,
  label,
  className = "",
}: AirlineLogoProps) {
  const airline = getAirline(iata);
  const src = airline ? airlineLogoUrl(airline, kind) : null;
  const a11y = label
    ? { role: "img", "aria-label": label }
    : { "aria-hidden": true as const };

  if (!airline || !src) {
    return (
      <span
        {...a11y}
        style={{ width: size, height: size }}
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-paper-hover font-display text-caption font-semibold text-on-light-secondary ring-1 ring-outline-subtle ${className}`}
      >
        {iata.toUpperCase().slice(0, 3)}
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      height={size}
      width={kind === "icon" ? size : size * 3}
      unoptimized
      className={`shrink-0 object-contain ${className}`}
      style={{
        height: size,
        width: kind === "icon" ? size : "auto",
        maxWidth: kind === "icon" ? size : size * 3,
      }}
    />
  );
}
