import { toneFill, type StatusTone } from "./tones";

export type StatusSwatchProps = {
  tone: StatusTone;
  /** Diameter in px. */
  size?: number;
  /** `light` for light surfaces, `dark` for dark surfaces. */
  variant?: "dark" | "light";
};

export function StatusSwatch({
  tone,
  size = 28,
  variant = "light",
}: StatusSwatchProps) {
  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0 rounded-full"
      style={{ width: size, height: size, background: toneFill(tone, variant) }}
    />
  );
}
