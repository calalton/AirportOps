import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import { Logo } from "./Logo";
import { testOnly } from "../../../../.storybook/testOnly";

const meta = preview.meta({
  component: Logo,
  argTypes: {
    variant: { control: "inline-radio", options: ["light", "dark"] },
    layout: { control: "inline-radio", options: ["lockup", "mark"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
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
  play: testOnly(async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "AirportOps" })).toBeVisible();
  }),
});

export const Dark = Light.extend({ args: { variant: "dark" } });

export const Mark = Light.extend({ args: { layout: "mark" } });
