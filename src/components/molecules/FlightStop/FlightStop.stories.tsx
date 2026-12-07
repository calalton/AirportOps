import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import { FlightStop } from "./FlightStop";
import { testOnly } from "../../../../.storybook/testOnly";

const meta = preview.meta({
  component: FlightStop,
  args: {
    code: "LHR",
    city: "London",
    at: "2026-08-26T19:30:00Z",
    timeZone: "Europe/London",
    terminal: "5",
    gate: "B32",
  },
  decorators: [
    (Story) => (
      <div className="w-64 bg-[#1a1a1a] p-6">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story({
  play: testOnly(async ({ canvas }) => {
    await expect(canvas.getByText("LHR")).toBeVisible();
    await expect(canvas.getByText("Aug 26, 8:30 PM")).toBeVisible();
    await expect(canvas.getByText("Terminal 5 · Gate B32")).toBeVisible();
  }),
});

export const Delayed = meta.story({
  args: { estimatedAt: "2026-08-26T19:55:00Z" },
  play: testOnly(async ({ canvas }) => {
    await expect(canvas.getByText("Estimated")).toBeInTheDocument();
    await expect(canvas.getByText("8:55 PM")).toBeVisible();
    await expect(canvas.getByText("Aug 26, 8:30 PM")).toHaveClass(
      "line-through",
    );
  }),
});

export const Cancelled = meta.story({
  args: { cancelled: true },
  play: testOnly(async ({ canvas }) => {
    await expect(canvas.getByText("Aug 26, 8:30 PM")).toHaveClass(
      "line-through",
    );
  }),
});
