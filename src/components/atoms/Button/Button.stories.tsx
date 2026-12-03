import { useState } from "react";
import preview from "../../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import { Button } from "./Button";
import type { IconName } from "../Icon";

const meta = preview.meta({
  component: Button,
  args: { children: "Choose Seats", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["dark", "light"] },
    iconPosition: { control: "inline-radio", options: ["start", "end"] },
  },
  decorators: [
    (Story, { args }) => (
      <div className={args.variant === "light" ? "bg-neutral-900 p-16" : "bg-white p-16"}>
        <Story />
      </div>
    ),
  ],
});

export const Dark = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Choose Seats" });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
    button.blur(); // clear the focus ring left by the test click
  },
});

export const Light = meta.story({ args: { variant: "light" } });

export const TextOnly = meta.story({ args: { children: "View Report" } });

export const IconAndText = meta.story({
  args: { icon: "seat" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Choose Seats" })).toBeVisible();
  },
});

export const IconAfterText = meta.story({ args: { icon: "arrow-right", iconPosition: "end", children: "Next Flight" } });

export const IconOnly = meta.story({
  args: { icon: "departure", children: undefined, "aria-label": "Departures" },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Departures" });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
    button.blur();
  },
});

export const LightIconAndText = meta.story({ args: { variant: "light", icon: "report", children: "Daily Report" } });

export const LightIconOnly = meta.story({
  args: { variant: "light", icon: "radar", children: undefined, "aria-label": "Radar" },
});

export const Disabled = meta.story({
  args: { disabled: true, icon: "seat" },
  play: async ({ canvas, args }) => {
    await expect(canvas.getByRole("button", { name: "Choose Seats" })).toBeDisabled();
    await expect(args.onClick).not.toHaveBeenCalled();
  },
});

export const Loading = meta.story({
  args: { loading: true, icon: "seat" },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole("button", { name: "Choose Seats" });
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
});

export const KeyboardFocus = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.tab();
    const button = canvas.getByRole("button", { name: "Choose Seats" });
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
});

/** Active state on a dark button (light surface). */
export const ActiveDark = meta.story({
  args: { active: true, icon: "plane", children: "Flights" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Flights" })).toHaveAttribute("aria-pressed", "true");
  },
});

/** Active state on a light button (dark surface): soft indigo fill. */
export const ActiveLight = meta.story({
  args: { variant: "light", active: true, icon: "plane", children: "Flights" },
});

/** Button content as a link: renders an `<a>`. */
export const AsLink = meta.story({
  args: { href: "#flights", children: "Flights", icon: "plane", onClick: fn((e: { preventDefault: () => void }) => e.preventDefault()) },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Flights" });
    await expect(link).toHaveAttribute("href", "#flights");
  },
});

export const ExternalLink = meta.story({
  args: { href: "https://example.com", target: "_blank", children: "Weather", icon: "weather-cloud" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Weather" })).toHaveAttribute("rel", "noopener noreferrer");
  },
});

export const DisabledLink = meta.story({
  args: { href: "#flights", children: "Flights", disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Flights" })).toHaveAttribute("aria-disabled", "true");
  },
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
    <nav aria-label={`${variant} header`} className={`flex gap-3 p-6 ${variant === "light" ? "bg-neutral-900" : "bg-white"}`}>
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

/** Header nav in both modes; the clicked link becomes the active one. */
export const HeaderNav = meta.story({
  decorators: [],
  render: () => (
    <div className="space-y-4">
      <Nav variant="dark" />
      <Nav variant="light" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const nav = canvas.getByRole("navigation", { name: "dark header" });
    const links = nav.querySelectorAll("a");
    await expect(links[0]).toHaveAttribute("aria-current", "page");
    await userEvent.click(links[2]);
    await expect(links[2]).toHaveAttribute("aria-current", "page");
    await expect(links[0]).not.toHaveAttribute("aria-current");
    links[2].blur();
  },
});
