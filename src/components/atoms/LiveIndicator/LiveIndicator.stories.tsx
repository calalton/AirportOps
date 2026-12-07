import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import { LiveIndicator } from "./LiveIndicator";

const meta = preview.meta({
  component: LiveIndicator,
  decorators: [(Story) => <div className="bg-paper p-6"><Story /></div>],
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Live" })).toBeVisible();
  },
});
