import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import { Field, fieldControl } from "./Field";
import { testOnly } from "../../../../.storybook/testOnly";

const meta = preview.meta({
  component: Field,
  args: {
    label: "Flight number",
    children: <input className={fieldControl()} placeholder="BA 117" />,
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
  play: testOnly(async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Flight number");
    await userEvent.type(input, "BA 117");
    await expect(input).toHaveValue("BA 117");
  }),
});

export const Dark = Light.extend({
  args: {
    variant: "dark",
    children: <input className={fieldControl("dark")} placeholder="BA 117" />,
  },
});
