import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import { airlines } from "../../../data/airlines";
import { AirlineLogo } from "./AirlineLogo";
import { testOnly } from "../../../../.storybook/testOnly";

const meta = preview.meta({
  component: AirlineLogo,
  args: { iata: "BA" },
  argTypes: { kind: { control: "inline-radio", options: ["icon", "logo"] } },
});

export const Icon = meta.story({
  args: { label: "British Airways" },
  play: testOnly(async ({ canvas }) => {
    await expect(
      canvas.getByRole("img", { name: "British Airways" }),
    ).toBeVisible();
  }),
});

export const FullLogo = meta.story({
  args: { kind: "logo", size: 64, label: "British Airways" },
});

export const UnknownCode = meta.story({
  args: { iata: "ZZ", label: "Unknown airline" },
  play: testOnly(async ({ canvas }) => {
    await expect(
      canvas.getByRole("img", { name: "Unknown airline" }),
    ).toHaveTextContent("ZZ");
  }),
});

export const Gallery = meta.story({
  render: () => (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-4 p-6">
      {airlines.map((a) => (
        <li
          key={a.slug}
          className="flex flex-col items-center gap-2 rounded-lg border border-neutral-200 p-3 text-center"
        >
          <AirlineLogo iata={a.iata ?? ""} label={a.name} />
          <span className="text-xs">{a.name}</span>
          <code className="text-xs text-neutral-500">{a.iata}</code>
        </li>
      ))}
    </ul>
  ),
});
