import preview from "../../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { StatusRow } from "./StatusRow";
import { testOnly } from "../../../../.storybook/testOnly";

const meta = preview.meta({
  component: StatusRow,
  args: { tone: "medium", label: "Delayed", count: 6, onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["light", "dark"] },
  },
  decorators: [
    (Story, { args }) => (
      <ul
        className={`w-72 p-6 ${args.variant === "dark" ? "bg-ink" : "bg-paper"}`}
      >
        <Story />
      </ul>
    ),
  ],
});

export const Light = meta.story({
  play: testOnly(async ({ canvas, userEvent, args }) => {
    const row = canvas.getByRole("button", { name: /Delayed/ });
    await expect(row).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(row);
    await expect(args.onClick).toHaveBeenCalledOnce();
    row.blur();
  }),
});

export const Active = meta.story({
  args: { active: true },
  play: testOnly(async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: /Delayed/ }),
    ).toHaveAttribute("aria-pressed", "true");
  }),
});

export const Dark = Light.extend({ args: { variant: "dark" } });

export const DarkActive = Active.extend({ args: { variant: "dark" } });
