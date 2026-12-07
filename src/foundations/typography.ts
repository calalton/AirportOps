export type FontFamily = {
  token: "--font-display" | "--font-sans";
  utility: "font-display" | "font-sans";
  name: string;
  role: string;
  usage: string;
  weights: readonly { label: string; utility: string }[];
};

export const fontFamilies: FontFamily[] = [
  {
    token: "--font-display",
    utility: "font-display",
    name: "Saira Expanded",
    role: "Display",
    usage: "Titles, buttons, field values, airport and airline codes. The wide, squared cut that the logo lettering is based on. True italics",
    weights: [
      { label: "Regular", utility: "font-normal" },
      { label: "Medium", utility: "font-medium" },
      { label: "Semibold", utility: "font-semibold" },
      { label: "Bold", utility: "font-bold" },
      { label: "Extrabold", utility: "font-extrabold" },
    ],
  },
  {
    token: "--font-sans",
    utility: "font-sans",
    name: "Barlow",
    role: "Text",
    usage: "Body copy, city names, labels, flight numbers, times and counts (add tabular-nums so digits line up). Drawn for road and airport signage. True italics",
    weights: [
      { label: "Regular", utility: "font-normal" },
      { label: "Medium", utility: "font-medium" },
      { label: "Semibold", utility: "font-semibold" },
      { label: "Bold", utility: "font-bold" },
    ],
  },
];

export type TextSize = { utility: `text-${string}`; size: string; lineHeight: string; usage: string };

export const textSizes: TextSize[] = [
  { utility: "text-display", size: "2.5rem", lineHeight: "1.1", usage: "Headline figures" },
  { utility: "text-headline", size: "1.5rem", lineHeight: "1.2", usage: "Page titles" },
  { utility: "text-title", size: "1.25rem", lineHeight: "1.3", usage: "Large button text, city names" },
  { utility: "text-subtitle", size: "1.125rem", lineHeight: "1.3", usage: "Card titles, airport codes" },
  { utility: "text-body", size: "1rem", lineHeight: "1.5", usage: "Body copy, field values, compact buttons" },
  { utility: "text-label", size: "0.875rem", lineHeight: "1.3", usage: "Labels, times, segmented options" },
  { utility: "text-caption", size: "0.75rem", lineHeight: "1.25", usage: "Field labels, small badges" },
];
