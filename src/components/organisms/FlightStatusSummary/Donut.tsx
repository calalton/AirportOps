import { arc } from "d3-shape";
import { toneFill, type StatusTone } from "../../atoms/StatusSwatch";

export type DonutSegment = { tone: StatusTone; value: number };

const SIZE = 240;
const RADIUS = 86;
const THICKNESS = 58;
const GAP = 0.04;
const CORNER = 16;
// Each segment gets at least this many degrees so its rounded ends never collapse on a small share.
const MIN_SWEEP = 22;

const segmentPath = arc<{ start: number; end: number }>()
  .innerRadius(RADIUS - THICKNESS / 2)
  .outerRadius(RADIUS + THICKNESS / 2)
  .cornerRadius(CORNER)
  .padAngle(GAP)
  .startAngle((d) => d.start)
  .endAngle((d) => d.end);

export function Donut({
  segments,
  dimmed = [],
  variant = "light",
}: {
  segments: DonutSegment[];
  dimmed?: StatusTone[];
  variant?: "dark" | "light";
}) {
  const shown = segments.filter((s) => s.value > 0);
  const total = shown.reduce((sum, s) => sum + s.value, 0);
  const small = shown.filter((s) => (s.value / total) * 360 < MIN_SWEEP);
  const roomy = shown.reduce(
    (sum, s) => sum + (small.includes(s) ? 0 : s.value),
    0,
  );
  const sweeps = shown.map((s) =>
    small.includes(s)
      ? MIN_SWEEP
      : (s.value / roomy) * (360 - small.length * MIN_SWEEP),
  );
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className="mx-auto block size-56"
    >
      <g transform={`translate(${SIZE / 2} ${SIZE / 2})`}>
        {shown.map(({ tone }, i) => {
          const start = sweeps.slice(0, i).reduce((sum, w) => sum + w, 0);
          const d =
            segmentPath({
              start: toRad(start),
              end: toRad(start + sweeps[i]),
            }) ?? "";
          return (
            <path
              key={tone}
              d={d}
              fill={toneFill(tone, variant)}
              opacity={dimmed.includes(tone) ? 0.3 : 1}
              className="transition-opacity duration-(--duration-press) ease-press motion-reduce:transition-none"
            />
          );
        })}
      </g>
    </svg>
  );
}
