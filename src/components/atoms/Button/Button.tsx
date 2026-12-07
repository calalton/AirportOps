import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  ReactNode,
} from "react";
import { Icon, type IconName } from "../Icon";

type Common = {
  /** `dark` for light surfaces, `light` for dark surfaces. */
  variant?: "dark" | "light";
  /** `sm` for compact placements such as a form row. */
  size?: "md" | "sm";
  /** Where the icon sits when both icon and text are given. */
  iconPosition?: "start" | "end";
  /**
   * Marks the current item (header tab, nav link, toggle) with a simple
   * monotone inversion. Sets `aria-current="page"` on links, `aria-selected` for
   * `role="tab"`, otherwise `aria-pressed`.
   */
  active?: boolean;
  /**
   * Shows a spinner and blocks activation while work is in progress. Stays
   * focusable (aria-disabled, not disabled) and announces aria-busy.
   */
  loading?: boolean;
};

type AsButton = Common &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
    href?: undefined;
  };
type AsLink = Common &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
    href: string;
    disabled?: boolean;
  };

type WithText = { children: ReactNode; icon?: IconName };
/** Icon only: an accessible name is required because there is no text. */
type IconOnly = { children?: undefined; icon: IconName; "aria-label": string };

export type ButtonProps = (AsButton | AsLink) & (WithText | IconOnly);

const variants = {
  dark: {
    rest: "bg-ink text-paper [--glow:var(--color-glow)] hover:bg-ink-strong",
    active:
      "bg-paper text-ink ring-1 ring-outline-on-light [--glow:var(--color-glow-soft)]",
  },
  light: {
    rest: "bg-paper text-ink ring-1 ring-outline-subtle [--glow:var(--color-glow-soft)] hover:bg-paper-hover",
    active:
      "bg-charcoal text-paper ring-1 ring-outline-on-dark [--glow:var(--color-glow-strong)]",
  },
} as const;

const sizes = {
  md: { iconOnly: "p-5 text-title", withText: "px-12 py-5 text-title" },
  sm: { iconOnly: "p-3.5 text-body", withText: "px-7 py-4 text-body" },
} as const;

const base = [
  "inline-flex shrink-0 cursor-pointer whitespace-nowrap touch-manipulation select-none items-center justify-center gap-3",
  "rounded-full font-display font-medium",
  "shadow-button hover:shadow-button-hover",
  "transition-[transform,box-shadow,background-color,color] duration-(--duration-press) ease-press active:scale-[0.97]",
  "motion-reduce:transition-none motion-reduce:active:scale-100",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
  "forced-colors:border forced-colors:border-[ButtonText]",
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:active:scale-100",
  "aria-busy:cursor-progress aria-busy:opacity-80",
].join(" ");

const isInternal = (href: string, target?: string) =>
  target !== "_blank" && !/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href);

export function Button(props: ButtonProps) {
  const {
    variant = "dark",
    size = "md",
    iconPosition = "start",
    active,
    loading = false,
    icon,
    children,
    className = "",
    ...rest
  } = props;

  const iconSize = size === "sm" ? 20 : 24;
  const isActive = active === true;
  const iconOnly = children === undefined || children === null;
  const blocked =
    loading ||
    ("disabled" in rest && !!rest.disabled && rest.href !== undefined);
  const glyph = loading ? (
    <Icon
      name="loading"
      size={iconSize}
      className="shrink-0 animate-spin motion-reduce:animate-none"
    />
  ) : icon ? (
    <Icon name={icon} size={iconSize} className="shrink-0" />
  ) : null;

  const classes = [
    base,
    sizes[size][iconOnly ? "iconOnly" : "withText"],
    variants[variant][isActive ? "active" : "rest"],
    blocked && rest.href !== undefined
      ? "pointer-events-none cursor-not-allowed opacity-50 shadow-none"
      : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {iconPosition === "start" && glyph}
      {children}
      {iconPosition === "end" && glyph}
    </>
  );

  if (rest.href !== undefined) {
    const {
      href,
      onClick,
      target,
      rel,
      disabled: _disabled,
      ...anchor
    } = rest as AsLink;
    void _disabled;
    const shared = {
      ...(anchor as object),
      className: classes,
      target,
      rel: target === "_blank" ? (rel ?? "noopener noreferrer") : rel,
      "aria-current": isActive ? ("page" as const) : undefined,
      "aria-busy": loading || undefined,
      "aria-disabled": blocked || undefined,
      tabIndex: blocked ? -1 : undefined,
      onClick: blocked
        ? (e: MouseEvent<HTMLAnchorElement>) => e.preventDefault()
        : onClick,
    };
    return isInternal(href, target) ? (
      <Link href={href} {...shared}>
        {content}
      </Link>
    ) : (
      <a href={href} {...shared}>
        {content}
      </a>
    );
  }

  const { type = "button", onClick, role, ...button } = rest as AsButton;
  return (
    <button
      {...(button as object)}
      type={type}
      role={role}
      className={classes}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      aria-selected={role === "tab" ? isActive : undefined}
      aria-pressed={role === "tab" || active === undefined ? undefined : active}
      onClick={loading ? (e) => e.preventDefault() : onClick}
    >
      {content}
    </button>
  );
}
