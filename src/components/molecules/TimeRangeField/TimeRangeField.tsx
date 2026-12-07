import { Field, fieldControl } from "../../atoms/Field";
import { Icon } from "../../atoms/Icon";

export type TimeRangeFieldProps = {
  label?: string;
  /** 24-hour "HH:MM" window start, or an empty string for no limit. */
  from: string;
  /** 24-hour "HH:MM" window end, or an empty string for no limit. */
  to: string;
  onChange: (range: { from: string; to: string }) => void;
  /** Marks the field as failing validation: error border and icon. */
  invalid?: boolean;
  /** `light` for light surfaces, `dark` for dark surfaces. */
  variant?: "dark" | "light";
  className?: string;
};

export function TimeRangeField({
  label = "Time window",
  from,
  to,
  onChange,
  invalid = false,
  variant = "light",
  className,
}: TimeRangeFieldProps) {
  const control = `${fieldControl(variant)} w-auto! min-w-0 flex-none tabular-nums max-sm:flex-1 max-sm:[&::-webkit-calendar-picker-indicator]:hidden`;
  return (
    <Field
      group
      label={label}
      variant={variant}
      invalid={invalid}
      trailing={invalid ? <Icon name="error" size={20} /> : undefined}
      className={className}
      icon={<Icon name="clock" size={20} />}
    >
      <span className="flex min-w-0 items-center gap-3 max-sm:gap-2">
        <input
          type="time"
          aria-label="From"
          aria-invalid={invalid || undefined}
          value={from}
          onChange={(e) => onChange({ from: e.target.value, to })}
          className={control}
        />
        <span aria-hidden="true" className="text-on-light-muted">
          –
        </span>
        <input
          type="time"
          aria-label="To"
          aria-invalid={invalid || undefined}
          value={to}
          onChange={(e) => onChange({ from, to: e.target.value })}
          className={control}
        />
      </span>
    </Field>
  );
}
