import { useId } from "react";

type Variant = "dark" | "light";

export type SegmentedOption<T extends string> = { value: T; label: string };

export type SegmentedProps<T extends string> = {
  /** Accessible name of the group. */
  label: string;
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** `light` for light surfaces, `dark` for dark surfaces. */
  variant?: Variant;
  className?: string;
};

const looks = {
  light: {
    group: "bg-paper-hover ring-outline-faint",
    option:
      "text-on-light-secondary has-[:checked]:bg-ink has-[:checked]:text-paper",
  },
  dark: {
    group: "bg-charcoal ring-outline-on-dark",
    option:
      "text-on-dark-secondary has-[:checked]:bg-paper has-[:checked]:text-ink",
  },
} as const;

export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  variant = "light",
  className = "",
}: SegmentedProps<T>) {
  const name = useId();
  const look = looks[variant];
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`flex rounded-full sm:inline-flex p-1 ring-1 ${look.group} ${className}`}
    >
      {options.map((option) => (
        <label
          key={option.value}
          className={`flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-full px-5 font-display text-label font-medium transition-colors duration-(--duration-press) ease-press has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus motion-reduce:transition-none forced-colors:has-[:checked]:bg-[Highlight] forced-colors:has-[:checked]:text-[HighlightText] ${look.option}`}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
            className="sr-only"
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}
