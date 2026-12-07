import preview from "../../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { StatusRow } from "./StatusRow";

const meta = preview.meta({
  component: StatusRow,
  args: { tone: "medium", label: "Delayed", count: 6, onClick: fn() },
  decorators: [(Story) => <ul className="w-72 bg-paper p-6"><Story /></ul>],
});

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const row = canvas.getByRole("button", { name: /Delayed/ });
    await expect(row).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(row);
    await expect(args.onClick).toHaveBeenCalledOnce();
    row.blur();
  },
});

export const Active = meta.story({
  args: { active: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: /Delayed/ })).toHaveAttribute("aria-pressed", "true");
  },
});
