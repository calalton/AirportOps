import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";
import { Icon, type IconName } from "../Icon";

type Common = {
  /** `dark` for light surfaces, `light` for dark surfaces. */
  variant?: "dark" | "light";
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

/** A real `<button>` (onClick, forms). */
type AsButton = Common & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & { href?: undefined };
/** A link (`<a>`, or Next `<Link>` for internal paths) when `href` is given. */
type AsLink = Common & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & { href: string; disabled?: boolean };

type WithText = { children: ReactNode; icon?: IconName };
/** Icon only: an accessible name is required because there is no text. */
type IconOnly = { children?: undefined; icon: IconName; "aria-label": string };

export type ButtonProps = (AsButton | AsLink) & (WithText | IconOnly);

// What differs per variant, at rest and when `active`. Everything else lives in `base`;
// shadow colour comes from --glow. Active is monotone: the button inverts (white on `dark`, charcoal on `light`).
const variants = {
  dark: {
    rest: "bg-[#1a1a1a] text-white [--glow:rgba(0,0,0,0.28)] hover:bg-black",
    active: "bg-white text-[#1a1a1a] ring-1 ring-black/25 [--glow:rgba(0,0,0,0.14)]",
  },
  light: {
    rest: "bg-white text-[#1a1a1a] ring-1 ring-black/10 [--glow:rgba(0,0,0,0.14)] hover:bg-neutral-50",
    active: "bg-neutral-800 text-white ring-1 ring-white/30 [--glow:rgba(0,0,0,0.4)]",
  },
} as const;

const base = [
  "inline-flex shrink-0 cursor-pointer whitespace-nowrap touch-manipulation select-none items-center justify-center gap-3",
  "rounded-full text-xl font-medium",
  "shadow-[0_8px_20px_-4px_var(--glow)] hover:shadow-[0_12px_28px_-6px_var(--glow)]",
  "transition-[transform,box-shadow,background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]",
  "motion-reduce:transition-none motion-reduce:active:scale-100",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]",
  "forced-colors:border forced-colors:border-[ButtonText]",
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:active:scale-100",
  "aria-busy:cursor-progress aria-busy:opacity-80",
].join(" ");

const isInternal = (href: string, target?: string) =>
  target !== "_blank" && !/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href);

export function Button(props: ButtonProps) {
  const {
    variant = "dark",
    iconPosition = "start",
    active,
    loading = false,
    icon,
    children,
    className = "",
    ...rest
  } = props;

  const isActive = active === true;
  const iconOnly = children === undefined || children === null;
  const blocked = loading || ("disabled" in rest && !!rest.disabled && rest.href !== undefined);
  const glyph = loading ? (
    <Icon name="loading" className="shrink-0 animate-spin motion-reduce:animate-none" />
  ) : icon ? (
    <Icon name={icon} className="shrink-0" />
  ) : null;

  const classes = [
    base,
    iconOnly ? "p-5" : "px-12 py-5",
    variants[variant][isActive ? "active" : "rest"],
    blocked && rest.href !== undefined ? "pointer-events-none cursor-not-allowed opacity-50 shadow-none" : "",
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
    const { href, onClick, target, rel, disabled: _disabled, ...anchor } = rest as AsLink;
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
      onClick: blocked ? (e: MouseEvent<HTMLAnchorElement>) => e.preventDefault() : onClick,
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
