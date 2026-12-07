import type { ReactNode } from "react";

type Variant = "dark" | "light";

export type FieldProps = {
  label: string;
  /** Leading icon, e.g. `<Icon name="location" />`. */
  icon?: ReactNode;
  /** Trailing adornment, e.g. a chevron. */
  trailing?: ReactNode;
  /** The control: an `<input>` or `<select>` styled with `fieldControl`. */
  children: ReactNode;
  /** `light` for light surfaces, `dark` for dark surfaces. Also sets `color-scheme`, so native pickers match. */
  variant?: Variant;
  /** Use for several controls in one field: renders a labelled `role="group"` instead of a `<label>`. */
  group?: boolean;
  /** Draws the error border. Pair it with `aria-invalid` on the control and an error icon in `trailing`: colour alone is not enough. */
  invalid?: boolean;
  className?: string;
};

const looks = {
  light: {
    shell:
      "bg-paper ring-outline-subtle hover:ring-outline-on-light scheme-light",
    invalid: "ring-2 ring-error hover:ring-error",
    trailing: "text-error",
    label: "text-on-light-muted",
    icon: "text-on-light-muted",
    control: "text-ink placeholder:text-on-light-muted",
  },
  dark: {
    shell:
      "bg-charcoal ring-outline-on-dark hover:ring-on-dark-muted scheme-dark",
    invalid: "ring-2 ring-error-on-dark hover:ring-error-on-dark",
    trailing: "text-error-on-dark",
    label: "text-on-dark-muted",
    icon: "text-on-dark-muted",
    control: "text-paper placeholder:text-on-dark-muted",
  },
} as const;

export const fieldControl = (variant: Variant = "light") =>
  `w-full min-w-0 bg-transparent font-display text-body font-medium outline-none ${looks[variant].control}`;

export function Field({
  label,
  icon,
  trailing,
  children,
  variant = "light",
  group = false,
  invalid = false,
  className = "",
}: FieldProps) {
  const look = looks[variant];
  const Shell = group ? "div" : "label";
  return (
    <Shell
      {...(group ? { role: "group", "aria-label": label } : {})}
      className={`flex min-h-14 cursor-text items-center gap-3 rounded-field px-4 py-2 ring-1 transition-shadow duration-(--duration-press) ease-press has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus motion-reduce:transition-none forced-colors:border forced-colors:border-[CanvasText] ${invalid ? look.invalid : look.shell} ${className}`}
    >
      {icon && (
        <span aria-hidden="true" className={`shrink-0 ${look.icon}`}>
          {icon}
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col">
        <span
          aria-hidden={group || undefined}
          className={`text-caption ${look.label}`}
        >
          {label}
        </span>
        {children}
      </span>
      {trailing && (
        <span
          aria-hidden="true"
          className={`shrink-0 ${invalid ? look.trailing : look.icon}`}
        >
          {trailing}
        </span>
      )}
    </Shell>
  );
}
