import { useState } from "react";
import preview from "../../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { AirportField } from "./AirportField";
import { testOnly } from "../../../../.storybook/testOnly";

const meta = preview.meta({
  component: AirportField,
  args: {
    onChange: fn(),
    value: null,
    airports: [
      { code: "LHR", name: "Heathrow", city: "London" },
      { code: "JFK", name: "John F. Kennedy", city: "New York" },
      { code: "DXB", name: "Dubai International", city: "Dubai" },
    ],
  },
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
    const [value, setValue] = useState<string | null>(args.value);
    return <AirportField {...args} value={value} onChange={setValue} />;
  },
  play: testOnly(async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Airport" });
    await userEvent.type(input, "jfk");
    await expect(input).toHaveValue("jfk");
    await userEvent.tab();
    await expect(input).toHaveValue("JFK · New York");
    await userEvent.clear(input);
    await userEvent.tab();
    await expect(input).toHaveValue("");
  }),
});

export const Dark = Light.extend({ args: { variant: "dark" } });
