import { StatusSwatch, type StatusTone } from "../../atoms/StatusSwatch";

export type StatusRowProps = {
  tone: StatusTone;
  label: string;
  count: number;
  /** Marks the selected row (inverts it, like an active Button). Only applies when `onClick` is given. */
  active?: boolean;
  /** Makes the row a toggle button, e.g. to filter by this status. */
  onClick?: () => void;
};

export function StatusRow({ tone, label, count, active = false, onClick }: StatusRowProps) {
  const content = (
    <>
      <StatusSwatch tone={tone} />
      <span className={`flex-1 text-left text-sm ${active ? "text-on-dark-secondary" : "text-on-light-secondary"}`}>{label}</span>
      <span className={`text-base font-medium tabular-nums ${active ? "text-paper" : "text-ink"}`}>{count}</span>
    </>
  );
  return (
    <li className="border-b border-outline-faint last:border-b-0 has-[[aria-pressed=true]]:border-transparent">
      {onClick ? (
        <button
          type="button"
          aria-pressed={active}
          onClick={onClick}
          className={`-mx-3 flex w-[calc(100%+1.5rem)] cursor-pointer items-center gap-4 rounded-2xl px-3 py-3 transition-colors duration-(--duration-press) ease-press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none ${
            active ? "bg-charcoal" : "hover:bg-paper-hover"
          }`}
        >
          {content}
        </button>
      ) : (
        <div className="flex items-center gap-4 py-3">{content}</div>
      )}
    </li>
  );
}
