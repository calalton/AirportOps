import { useState } from "react";
import preview from "../../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { Button } from "./Button";
import type { IconName } from "../Icon";
import { testOnly } from "../../../../.storybook/testOnly";

const meta = preview.meta({
  component: Button,
  args: { children: "Choose Seats", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["dark", "light"] },
    iconPosition: { control: "inline-radio", options: ["start", "end"] },
  },
  decorators: [
    (Story, { args }) => (
      <div
        className={args.variant === "light" ? "bg-ink p-16" : "bg-paper p-16"}
      >
        <Story />
      </div>
    ),
  ],
});

export const Dark = meta.story({
  play: testOnly(async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Choose Seats" });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
    button.blur(); // clear the focus ring left by the test click
  }),
});

export const Light = meta.story({ args: { variant: "light" } });

export const IconAndText = meta.story({
  args: { icon: "seat" },
  play: testOnly(async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Choose Seats" }),
    ).toBeVisible();
  }),
});

export const IconOnly = meta.story({
  args: { icon: "departure", children: undefined, "aria-label": "Departures" },
  play: testOnly(async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Departures" });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
    button.blur();
  }),
});

export const Small = meta.story({
  args: { size: "sm", icon: "search", children: "Search" },
  play: testOnly(async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Search" })).toBeVisible();
  }),
});

export const Disabled = meta.story({
  args: { disabled: true, icon: "seat" },
  play: testOnly(async ({ canvas, args }) => {
    await expect(
      canvas.getByRole("button", { name: "Choose Seats" }),
    ).toBeDisabled();
    await expect(args.onClick).not.toHaveBeenCalled();
  }),
});

export const Loading = meta.story({
  args: { loading: true, icon: "seat" },
  play: testOnly(async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Choose Seats" });
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  }),
});

export const AsLink = meta.story({
  args: {
    href: "#flights",
    children: "Flights",
    icon: "plane",
    onClick: fn((e: { preventDefault: () => void }) => e.preventDefault()),
  },
  play: testOnly(async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Flights" });
    await expect(link).toHaveAttribute("href", "#flights");
  }),
});

const items: { label: string; icon: IconName; href: string }[] = [
  { label: "Flights", icon: "plane", href: "#flights" },
  { label: "Operations", icon: "radar", href: "#operations" },
  { label: "Analytics", icon: "performance", href: "#analytics" },
  { label: "Reports", icon: "report", href: "#reports" },
];

function Nav({ variant }: { variant: "dark" | "light" }) {
  const [current, setCurrent] = useState("Flights");
  return (
    <nav
      aria-label={`${variant} header`}
      className={`flex gap-3 p-6 ${variant === "light" ? "bg-neutral-900" : "bg-white"}`}
    >
      {items.map(({ label, icon, href }) => (
        <Button
          key={label}
          variant={variant}
          href={href}
          icon={icon}
          active={current === label}
          onClick={(e) => {
            e.preventDefault();
            setCurrent(label);
          }}
        >
          {label}
        </Button>
      ))}
    </nav>
  );
}

export const HeaderNav = meta.story({
  decorators: [],
  render: () => (
    <div className="space-y-4">
      <Nav variant="dark" />
      <Nav variant="light" />
    </div>
  ),
  play: testOnly(async ({ canvas, userEvent }) => {
    const nav = canvas.getByRole("navigation", { name: "dark header" });
    const links = nav.querySelectorAll("a");
    await expect(links[0]).toHaveAttribute("aria-current", "page");
    await userEvent.click(links[2]);
    await expect(links[2]).toHaveAttribute("aria-current", "page");
    await expect(links[0]).not.toHaveAttribute("aria-current");
    links[2].blur();
  }),
});
