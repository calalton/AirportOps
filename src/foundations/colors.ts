export type ColorToken = { name: `--color-${string}`; usage: string };
export type ColorGroup = { title: string; tokens: ColorToken[] };

export const colorGroups: ColorGroup[] = [
  {
    title: "Neutrals",
    tokens: [
      { name: "--color-neutral-500", usage: "Muted text on light; timeline dot on dark" },
      { name: "--color-neutral-600", usage: "Text on the sky header; timeline line on dark" },
    ],
  },
  {
    title: "Surfaces",
    tokens: [
      { name: "--color-ink", usage: "Dark button and dark card background; primary text on light surfaces" },
      { name: "--color-ink-strong", usage: "Dark button hover" },
      { name: "--color-charcoal", usage: "Active light button and active light card" },
      { name: "--color-paper", usage: "Light button and light card background; primary text on dark surfaces" },
      { name: "--color-paper-hover", usage: "Light button hover; unknown-airline badge" },
    ],
  },
  {
    title: "Text on dark",
    tokens: [
      { name: "--color-on-dark-secondary", usage: "City names on dark cards" },
      { name: "--color-on-dark-muted", usage: "Dates and times on dark cards" },
    ],
  },
  {
    title: "Text on light",
    tokens: [
      { name: "--color-on-light-secondary", usage: "City names on light cards" },
      { name: "--color-on-light-muted", usage: "Dates and times on light cards" },
      { name: "--color-on-sky-muted", usage: "Flight number and status on the sky header" },
    ],
  },
  {
    title: "Outlines and focus",
    tokens: [
      { name: "--color-outline-faint", usage: "Light card at rest" },
      { name: "--color-outline-subtle", usage: "Light button at rest" },
      { name: "--color-outline-on-light", usage: "Active dark button and active dark card (white fill)" },
      { name: "--color-outline-faint-on-dark", usage: "Dividers on dark surfaces" },
      { name: "--color-outline-on-dark", usage: "Active light button and active light card" },
      { name: "--color-focus", usage: "Keyboard focus ring" },
      { name: "--color-error", usage: "Invalid field border and icon on light surfaces" },
      { name: "--color-error-on-dark", usage: "Invalid field border and icon on dark surfaces" },
    ],
  },
  {
    title: "Timeline",
    tokens: [
      { name: "--color-dot-dark", usage: "Timeline dots on dark cards" },
      { name: "--color-line-dark", usage: "Timeline line on dark cards" },
      { name: "--color-timeline-light", usage: "Timeline dots and line on light cards" },
    ],
  },
  {
    title: "Airline header sky",
    tokens: [
      { name: "--color-sky-top", usage: "Light blue start of the header gradient" },
      { name: "--color-sky-bottom", usage: "Near-white end of the header gradient" },
      { name: "--color-cloud", usage: "Cloud puffs" },
      { name: "--color-cloud-faint", usage: "Faint cloud puff" },
      { name: "--color-cloud-shadow", usage: "Shadow under the clouds" },
    ],
  },
  {
    title: "Chart",
    tokens: [
      { name: "--color-chart-accent", usage: "First status segment (the one accent colour)" },
      { name: "--color-chart-strong", usage: "Second status segment" },
      { name: "--color-chart-medium", usage: "Third status segment" },
      { name: "--color-chart-soft", usage: "Fourth status segment" },
      { name: "--color-chart-faint", usage: "Fifth status segment" },
      { name: "--color-chart-accent-on-dark", usage: "First status segment on dark surfaces" },
      { name: "--color-chart-strong-on-dark", usage: "Second status segment on dark surfaces" },
      { name: "--color-chart-medium-on-dark", usage: "Third status segment on dark surfaces" },
      { name: "--color-chart-soft-on-dark", usage: "Fourth status segment on dark surfaces" },
      { name: "--color-chart-faint-on-dark", usage: "Fifth status segment on dark surfaces" },
    ],
  },
  {
    title: "Glow",
    tokens: [
      { name: "--color-glow-soft", usage: "Shadow colour for light buttons and the light card" },
      { name: "--color-glow", usage: "Shadow colour for the dark button" },
      { name: "--color-glow-strong", usage: "Shadow colour for the active light button and the dark card" },
    ],
  },
];

export const colorPairs: { fg: ColorToken["name"]; bg: ColorToken["name"]; use: string; min: number }[] = [
  { fg: "--color-paper", bg: "--color-ink", use: "Button and card text, dark", min: 4.5 },
  { fg: "--color-on-dark-secondary", bg: "--color-ink", use: "City on dark card", min: 4.5 },
  { fg: "--color-on-dark-muted", bg: "--color-ink", use: "Date on dark card", min: 4.5 },
  { fg: "--color-paper", bg: "--color-charcoal", use: "Active light button text", min: 4.5 },
  { fg: "--color-ink", bg: "--color-paper", use: "Button and card text, light", min: 4.5 },
  { fg: "--color-on-light-secondary", bg: "--color-paper", use: "City on light card", min: 4.5 },
  { fg: "--color-on-light-muted", bg: "--color-paper", use: "Date on light card", min: 4.5 },
  { fg: "--color-ink", bg: "--color-sky-top", use: "Airline name on sky header", min: 4.5 },
  { fg: "--color-on-sky-muted", bg: "--color-sky-bottom", use: "Flight number and status on sky header", min: 4.5 },
  { fg: "--color-focus", bg: "--color-paper", use: "Focus ring on light (non-text)", min: 3 },
  { fg: "--color-focus", bg: "--color-ink", use: "Focus ring on dark (non-text)", min: 3 },
  { fg: "--color-error", bg: "--color-paper", use: "Invalid border on light (non-text)", min: 3 },
  { fg: "--color-error-on-dark", bg: "--color-charcoal", use: "Invalid border on dark (non-text)", min: 3 },
];
