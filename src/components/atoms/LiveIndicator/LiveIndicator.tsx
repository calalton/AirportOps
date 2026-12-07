export type LiveIndicatorProps = {
  /** Accessible label announced for the indicator. */
  label?: string;
};

export function LiveIndicator({ label = "Live" }: LiveIndicatorProps) {
  return (
    <span
      role="img"
      aria-label={label}
      className="relative inline-flex size-2.5 shrink-0"
    >
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-chart-accent opacity-60 motion-reduce:animate-none" />
      <span className="relative inline-flex size-2.5 rounded-full bg-chart-accent" />
    </span>
  );
}
