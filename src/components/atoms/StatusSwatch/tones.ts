export const statusTones = ["accent", "strong", "medium", "soft", "faint"] as const;
export type StatusTone = (typeof statusTones)[number];

export const toneFill = (tone: StatusTone) => `var(--color-chart-${tone})`;
