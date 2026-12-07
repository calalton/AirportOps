import Image from "next/image";

export type LogoProps = {
  /** `light` for light surfaces, `dark` for dark surfaces. */
  variant?: "dark" | "light";
  /** `lockup` is the full logo with the name and tagline; `mark` is the plane and runway alone, for small spaces. */
  layout?: "lockup" | "mark";
  /** `sm` for a corner badge, `md` for headers and menus, `lg` for splash and sign-in screens. */
  size?: "sm" | "md" | "lg";
  /** Loads the image eagerly. Use it when the logo is the first thing on screen. */
  priority?: boolean;
  className?: string;
};

const artwork = {
  lockup: { file: "logo-lockup", ratio: 264 / 142, widths: { sm: 120, md: 180, lg: 320 } },
  mark: { file: "logo-mark", ratio: 180 / 76, widths: { sm: 48, md: 72, lg: 140 } },
} as const;

export function Logo({ variant = "light", layout = "lockup", size = "md", priority = false, className = "" }: LogoProps) {
  const { file, ratio, widths } = artwork[layout];
  const width = widths[size];
  return (
    <Image
      src={`/brand/${file}${variant === "dark" ? "-on-dark" : ""}.svg`}
      width={width}
      height={Math.round(width / ratio)}
      alt="AirportOps"
      priority={priority}
      className={className}
    />
  );
}
