import { Field, fieldControl } from "../../atoms/Field";
import { Icon, type IconName } from "../../atoms/Icon";

export type SelectFieldProps = {
  label: string;
  icon?: IconName;
  /** Text of the empty choice, e.g. "Any airline". */
  anyLabel: string;
  options: readonly { value: string; label: string }[];
  /** The chosen option, or `null` for the empty choice. */
  value: string | null;
  onChange: (value: string | null) => void;
  /** Marks the field as failing validation: error border and icon. */
  invalid?: boolean;
  /** `light` for light surfaces, `dark` for dark surfaces. */
  variant?: "dark" | "light";
  className?: string;
};

export function SelectField({
  label,
  icon,
  anyLabel,
  options,
  value,
  onChange,
  invalid = false,
  variant = "light",
  className,
}: SelectFieldProps) {
  return (
    <Field
      label={label}
      className={className}
      variant={variant}
      invalid={invalid}
      icon={icon && <Icon name={icon} size={20} />}
      trailing={
        <Icon
          name={invalid ? "error" : "chevron-down"}
          size={invalid ? 20 : 18}
        />
      }
    >
      <select
        aria-label={label}
        aria-invalid={invalid || undefined}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value || null)}
        className={`${fieldControl(variant)} cursor-pointer appearance-none truncate`}
      >
        <option value="">{anyLabel}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}
