import { useState } from "react";
import preview from "../../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { Segmented } from "./Segmented";
import { testOnly } from "../../../../.storybook/testOnly";

const options = [
  { value: "departures", label: "Departures" },
  { value: "arrivals", label: "Arrivals" },
] as const;

const meta = preview.meta({
  component: Segmented,
  args: { label: "Direction", options, value: "departures", onChange: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["light", "dark"] },
  },
  decorators: [
    (Story, { args }) => (
      <div className={`p-6 ${args.variant === "dark" ? "bg-ink" : "bg-paper"}`}>
        <Story />
      </div>
    ),
  ],
});

export const Light = meta.story({
  render: (args) => {
    const [value, setValue] = useState<string>(args.value);
    return <Segmented {...args} value={value} onChange={setValue} />;
  },
  play: testOnly(async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("radio", { name: "Departures" }),
    ).toBeChecked();
    await userEvent.click(canvas.getByRole("radio", { name: "Arrivals" }));
    await expect(canvas.getByRole("radio", { name: "Arrivals" })).toBeChecked();
    await expect(
      canvas.getByRole("radio", { name: "Departures" }),
    ).not.toBeChecked();
  }),
});

export const Dark = Light.extend({ args: { variant: "dark" } });
