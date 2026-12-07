import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import { StatusSwatch } from "./StatusSwatch";
import { statusTones } from "./tones";

const meta = preview.meta({
  component: StatusSwatch,
  args: { tone: "accent" },
  argTypes: { tone: { control: "select", options: statusTones } },
  decorators: [(Story) => <div className="bg-paper p-6"><Story /></div>],
});

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("span")).toHaveAttribute("aria-hidden", "true");
  },
});

export const Tones = meta.story({
  render: () => (
    <div className="flex gap-4">
      {statusTones.map((tone) => (
        <StatusSwatch key={tone} tone={tone} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll("span[aria-hidden]")).toHaveLength(statusTones.length);
  },
});
