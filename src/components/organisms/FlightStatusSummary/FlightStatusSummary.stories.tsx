import { useState } from "react";
import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import {
  FlightStatusSummary,
  type FlightStatusKey,
} from "./FlightStatusSummary";
import { testOnly } from "../../../../.storybook/testOnly";

const meta = preview.meta({
  component: FlightStatusSummary,
  args: {
    counts: {
      inFlight: 42,
      scheduled: 26,
      delayed: 14,
      landed: 38,
      cancelled: 8,
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["light", "dark"] },
  },
  decorators: [
    (Story, { args }) => (
      <div
        className={`p-6 ${args.variant === "dark" ? "bg-paper-hover" : "bg-ink"}`}
      >
        <Story />
      </div>
    ),
  ],
});

export const Light = meta.story({
  render: (args) => {
    const [selected, setSelected] = useState<FlightStatusKey | null>("delayed");
    return (
      <FlightStatusSummary
        {...args}
        selected={selected}
        onSelect={setSelected}
      />
    );
  },
  play: testOnly(async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("region", { name: "Live Status" }),
    ).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(5);
    const delayed = canvas.getByRole("button", { name: /Delayed/ });
    const landed = canvas.getByRole("button", { name: /Landed/ });
    await expect(delayed).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByRole("status")).toHaveTextContent(/^\d+Delayed$/);
    await userEvent.click(landed);
    await expect(landed).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByRole("status")).toHaveTextContent(/^\d+Landed$/);
    await expect(delayed).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(landed);
    await expect(landed).toHaveAttribute("aria-pressed", "false");
    landed.blur();
  }),
});

export const Dark = Light.extend({ args: { variant: "dark" } });
