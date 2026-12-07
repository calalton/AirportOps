import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import { StatusSwatch } from "./StatusSwatch";
import { statusTones } from "./tones";
import { testOnly } from "../../../../.storybook/testOnly";

const meta = preview.meta({
  component: StatusSwatch,
  args: { tone: "accent" },
  argTypes: {
    tone: { control: "select", options: statusTones },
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
  play: testOnly(async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("span")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  }),
});

export const Tones = meta.story({
  render: (args) => (
    <div className="flex gap-4">
      {statusTones.map((tone) => (
        <StatusSwatch key={tone} {...args} tone={tone} />
      ))}
    </div>
  ),
  play: testOnly(async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelectorAll("span[aria-hidden]"),
    ).toHaveLength(statusTones.length);
  }),
});

export const Dark = Tones.extend({ args: { variant: "dark" } });
