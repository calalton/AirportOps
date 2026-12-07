import { StatusSwatch, type StatusTone } from "../../atoms/StatusSwatch";

export type StatusRowProps = {
  tone: StatusTone;
  label: string;
  count: number;
  /** Marks the selected row (inverts it, like an active Button). Only applies when `onClick` is given. */
  active?: boolean;
  /** Makes the row a toggle button, e.g. to filter by this status. */
  onClick?: () => void;
  /** `light` for light surfaces, `dark` for dark surfaces. */
  variant?: "dark" | "light";
};

export function StatusRow({
  tone,
  label,
  count,
  active = false,
  onClick,
  variant = "light",
}: StatusRowProps) {
  const lightText = (variant === "dark") !== active;
  const content = (
    <>
      <StatusSwatch tone={tone} variant={lightText ? "dark" : "light"} />
      <span
        className={`flex-1 text-left text-label ${lightText ? "text-on-dark-secondary" : "text-on-light-secondary"}`}
      >
        {label}
      </span>
      <span
        className={`text-body font-bold tabular-nums ${lightText ? "text-paper" : "text-ink"}`}
      >
        {count}
      </span>
    </>
  );
  const divider =
    variant === "dark"
      ? "border-outline-faint-on-dark"
      : "border-outline-faint";
  const surface = active
    ? variant === "dark"
      ? "bg-paper"
      : "bg-charcoal"
    : variant === "dark"
      ? "hover:bg-charcoal"
      : "hover:bg-paper-hover";
  return (
    <li
      className={`border-b last:border-b-0 has-[[aria-pressed=true]]:border-transparent ${divider}`}
    >
      {onClick ? (
        <button
          type="button"
          aria-pressed={active}
          onClick={onClick}
          className={`-mx-3 flex min-h-11 w-[calc(100%+1.5rem)] cursor-pointer items-center gap-4 rounded-2xl px-3 py-3 transition-colors duration-(--duration-press) ease-press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] ${surface}`}
        >
          {content}
        </button>
      ) : (
        <div className="flex items-center gap-4 py-3">{content}</div>
      )}
    </li>
  );
}
