import { toneFill, type StatusTone } from "./tones";

export type StatusSwatchProps = {
  tone: StatusTone;
  /** Diameter in px. */
  size?: number;
};

export function StatusSwatch({ tone, size = 28 }: StatusSwatchProps) {
  return <span aria-hidden="true" className="inline-block shrink-0 rounded-full" style={{ width: size, height: size, background: toneFill(tone) }} />;
}
