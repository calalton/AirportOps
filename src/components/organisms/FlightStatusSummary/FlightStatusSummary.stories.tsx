import { useState } from "react";
import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import { FlightStatusSummary, type FlightStatusKey } from "./FlightStatusSummary";

const meta = preview.meta({
  component: FlightStatusSummary,
  args: { counts: { inFlight: 42, scheduled: 26, delayed: 14, landed: 38, cancelled: 8 } },
  decorators: [(Story) => <div className="bg-paper-hover p-6"><Story /></div>],
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Live Status" })).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(5);
    await expect(canvas.getByText("38")).toBeVisible();
  },
});

export const Filterable = meta.story({
  render: (args) => {
    const [selected, setSelected] = useState<FlightStatusKey | null>("delayed");
    return <FlightStatusSummary {...args} selected={selected} onSelect={setSelected} />;
  },
  play: async ({ canvas, userEvent }) => {
    const delayed = canvas.getByRole("button", { name: /Delayed/ });
    const landed = canvas.getByRole("button", { name: /Landed/ });
    await expect(delayed).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(landed);
    await expect(landed).toHaveAttribute("aria-pressed", "true");
    await expect(delayed).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(landed);
    await expect(landed).toHaveAttribute("aria-pressed", "false");
    landed.blur();
  },
});
