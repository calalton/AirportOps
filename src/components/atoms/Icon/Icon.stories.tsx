import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import { Icon } from "./Icon";
import { iconCategories, type IconName } from "./icons";
import { testOnly } from "../../../../.storybook/testOnly";

const meta = preview.meta({
  component: Icon,
  args: { name: "plane" },
});

export const Default = meta.story({
  play: testOnly(async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("svg")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  }),
});

export const Gallery = meta.story({
  render: () => (
    <div className="space-y-8 p-6">
      {Object.entries(iconCategories).map(([category, set]) => (
        <section key={category}>
          <h3 className="mb-3 text-sm font-semibold capitalize text-neutral-500">
            {category}
          </h3>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-4">
            {(Object.keys(set) as IconName[]).map((name) => (
              <div
                key={name}
                className="flex flex-col items-center gap-2 rounded-lg border border-neutral-200 p-3 text-center"
              >
                <Icon name={name} />
                <code className="whitespace-nowrap text-xs">{name}</code>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
});
