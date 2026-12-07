export const statusTones = [
  "accent",
  "strong",
  "medium",
  "soft",
  "faint",
] as const;
export type StatusTone = (typeof statusTones)[number];

export const toneFill = (
  tone: StatusTone,
  variant: "dark" | "light" = "light",
) => `var(--color-chart-${tone}${variant === "dark" ? "-on-dark" : ""})`;
