import type { LucideProps } from "lucide-react";
import { icons, type IconName } from "./icons";

export type IconProps = Omit<LucideProps, "ref"> & {
  name: IconName;
  /** Accessible label. Omit for decorative icons (hidden from screen readers). */
  label?: string;
};

export function Icon({
  name,
  label,
  size = 24,
  strokeWidth = 2,
  ...props
}: IconProps) {
  const Glyph = icons[name];
  return (
    <Glyph
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      {...props}
    />
  );
}
