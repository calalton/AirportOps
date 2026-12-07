import { useId, useState } from "react";
import { Field, fieldControl } from "../../atoms/Field";
import { Icon } from "../../atoms/Icon";

export type Airport = { code: string; name: string; city: string };

export type AirportFieldProps = {
  airports: readonly Airport[];
  /** IATA code of the chosen airport, or `null`. */
  value: string | null;
  onChange: (code: string | null) => void;
  label?: string;
  /** Marks the field as failing validation: error border, error icon and `aria-invalid`. */
  invalid?: boolean;
  /** `light` for light surfaces, `dark` for dark surfaces. */
  variant?: "dark" | "light";
  className?: string;
};

export const airportLabel = (a: Airport) => `${a.code} · ${a.city}`;

export function AirportField({
  airports,
  value,
  onChange,
  label = "Airport",
  invalid = false,
  variant = "light",
  className,
}: AirportFieldProps) {
  const listId = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const selected = airports.find((a) => a.code === value);
  const display = draft ?? (selected ? airportLabel(selected) : "");

  const commit = (text: string) => {
    setDraft(text);
    const typed = text.trim().toUpperCase();
    const match = airports.find(
      (a) => a.code === typed || airportLabel(a).toUpperCase() === typed,
    );
    if (match) onChange(match.code);
    else if (!typed) onChange(null);
  };

  return (
    <Field
      label={label}
      variant={variant}
      invalid={invalid}
      className={className}
      icon={<Icon name="location" size={20} />}
      trailing={invalid ? <Icon name="error" size={20} /> : undefined}
    >
      <input
        type="text"
        aria-label={label}
        aria-invalid={invalid || undefined}
        required
        list={listId}
        autoComplete="off"
        placeholder="City or airport code"
        value={display}
        onChange={(e) => commit(e.target.value)}
        onBlur={() => setDraft(null)}
        className={fieldControl(variant)}
      />
      <datalist id={listId}>
        {airports.map((a) => (
          <option key={a.code} value={airportLabel(a)} label={a.name} />
        ))}
      </datalist>
    </Field>
  );
}
