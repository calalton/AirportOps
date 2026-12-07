import { useState } from "react";
import preview from "../../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { testOnly } from "../../../../.storybook/testOnly";
import { TimeRangeField } from "./TimeRangeField";

const meta = preview.meta({
  component: TimeRangeField,
  args: { from: "", to: "", onChange: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["light", "dark"] },
  },
  decorators: [
    (Story, { args }) => (
      <div
        className={`w-80 p-6 ${args.variant === "dark" ? "bg-ink" : "bg-paper-hover"}`}
      >
        <Story />
      </div>
    ),
  ],
});

export const Light = meta.story({
  render: (args) => {
    const [range, setRange] = useState({ from: args.from, to: args.to });
    return <TimeRangeField {...args} {...range} onChange={setRange} />;
  },
  play: testOnly(async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("group", { name: "Time window" });
    await expect(group).toBeVisible();
    await userEvent.type(canvas.getByLabelText("From"), "0600AM");
    await userEvent.type(canvas.getByLabelText("To"), "0930AM");
    await expect(canvas.getByLabelText("From")).toHaveValue("06:00");
    await expect(canvas.getByLabelText("To")).toHaveValue("09:30");
  }),
});

export const Dark = Light.extend({ args: { variant: "dark" } });
