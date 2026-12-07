import { useState } from "react";
import preview from "../../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { SelectField } from "./SelectField";
import { testOnly } from "../../../../.storybook/testOnly";

const meta = preview.meta({
  component: SelectField,
  args: {
    onChange: fn(),
    label: "Airline",
    icon: "plane",
    anyLabel: "Any airline",
    value: null,
    options: [
      { value: "BA", label: "British Airways" },
      { value: "EK", label: "Emirates" },
      { value: "LH", label: "Lufthansa" },
    ],
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["light", "dark"] },
  },
  decorators: [
    (Story, { args }) => (
      <div
        className={`w-72 p-6 ${args.variant === "dark" ? "bg-ink" : "bg-paper-hover"}`}
      >
        <Story />
      </div>
    ),
  ],
});

export const Light = meta.story({
  render: (args) => {
    const [value, setValue] = useState<string | null>(args.value);
    return <SelectField {...args} value={value} onChange={setValue} />;
  },
  play: testOnly(async ({ canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: "Airline" });
    await expect(select).toHaveValue("");
    await userEvent.selectOptions(select, "EK");
    await expect(select).toHaveValue("EK");
    await userEvent.selectOptions(select, "");
    await expect(select).toHaveValue("");
  }),
});

export const Dark = Light.extend({ args: { variant: "dark" } });
