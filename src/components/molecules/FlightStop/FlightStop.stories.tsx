import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import { FlightStop } from "./FlightStop";

const meta = preview.meta({
  component: FlightStop,
  args: { code: "LHR", city: "London", at: "2026-08-26T19:30:00Z", timeZone: "Europe/London" },
  decorators: [
    (Story) => (
      <div className="w-64 bg-[#1a1a1a] p-6">
        <Story />
      </div>
    ),
  ],
});

export const Departure = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("LHR")).toBeVisible();
    await expect(canvas.getByText("Aug 26, 8:30 PM")).toBeVisible();
  },
});

export const Arrival = meta.story({
  args: { code: "JFK", city: "New York", at: "2026-08-27T03:05:00Z", timeZone: "America/New_York" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Aug 26, 11:05 PM")).toBeVisible();
  },
});

export const LongCityName = meta.story({
  args: { code: "LLA", city: "Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch International" },
});
