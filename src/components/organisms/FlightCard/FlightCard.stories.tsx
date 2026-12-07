import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import { FlightCard } from "./FlightCard";

// Placeholder emblem; swap in the real airline logo asset.
const Logo = (
  <svg viewBox="0 0 48 48" className="size-12" aria-hidden="true">
    <circle cx="24" cy="24" r="22" fill="#1d4ed8" />
    <path d="M10 30 L38 16 L30 34 L24 28 Z" fill="#fff" />
    <path d="M24 28 L30 34 L26 38 Z" fill="#dc2626" />
  </svg>
);

// Placeholder emblem; swap in the real airline logo asset.
const GulfLogo = (
  <svg viewBox="0 0 48 48" className="size-12" aria-hidden="true">
    <path d="M8 36 C16 28 22 14 40 10 C34 20 34 30 24 40 Z" fill="#a8946a" />
    <path d="M14 38 C20 32 26 24 36 18" stroke="#6b5a3a" strokeWidth="2" fill="none" />
  </svg>
);

const meta = preview.meta({
  component: FlightCard,
  args: {
    airline: "British Airways",
    logo: Logo,
    price: 626,
    departure: { code: "LHR", city: "London", at: "2026-08-26T19:30:00Z", timeZone: "Europe/London" },
    arrival: { code: "JFK", city: "New York", at: "2026-08-27T03:05:00Z", timeZone: "America/New_York" },
  },
  argTypes: { variant: { control: "inline-radio", options: ["dark", "light"] } },
  decorators: [
    (Story) => (
      <div className="bg-neutral-100 p-10">
        <Story />
      </div>
    ),
  ],
});

export const Dark = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("article", { name: "British Airways, LHR to JFK" })).toBeVisible();
    await expect(canvas.getByText("from $626")).toBeVisible();
    await expect(canvas.getByText("Aug 26, 8:30 PM")).toBeVisible();
    await expect(canvas.getByText("Aug 26, 11:05 PM")).toBeVisible();
  },
});

export const Light = meta.story({
  args: {
    variant: "light",
    airline: "Gulf Air",
    logo: GulfLogo,
    price: 555,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("article", { name: "Gulf Air, LHR to JFK" })).toBeVisible();
    await expect(canvas.getByText("from $555")).toBeVisible();
  },
});

export const ActiveDark = meta.story({
  args: { active: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("article")).toHaveAttribute("aria-current", "true");
  },
});

export const ActiveLight = meta.story({
  args: { variant: "light", active: true, airline: "Gulf Air", logo: GulfLogo, price: 555 },
});

export const WithoutPrice = meta.story({
  args: { price: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText(/^from/)).toBeNull();
  },
});

export const WithoutLogo = meta.story({ args: { logo: undefined } });

export const LongNames = meta.story({
  args: {
    airline: "Very Long Airline Name International Airways Group",
    arrival: { code: "LLA", city: "Llanfairpwllgwyngyllgogerychwyrndrobwll", at: "2026-08-27T03:05:00Z", timeZone: "Europe/London" },
  },
});
