# 0013. Field validation: native controls, no form library

- Status: Accepted
- Date: 2026-12-07

## Context
Required fields need visible error handling. The question was whether to add a form library (`react-hook-form`) or a schema library (Zod) to the component library. The project has neither; the Next.js 16 forms guide uses a native `<form>` with `useActionState` and names Zod or Valibot only for server-side validation.

## Decision
- Field components stay controlled and presentational: `value`, `onChange` and `invalid` come from the parent. `Field`, `AirportField`, `SelectField` and `TimeRangeField` take `invalid`.
- An invalid field shows a 2px error border (`--color-error`, `--color-error-on-dark`), an error icon in the trailing slot and `aria-invalid` on the control. There is no error text; colour is never the only cue, so the icon covers colour blindness and forced-colors mode.
- The form owns the rules. `FlightSearchBar` requires an airport: Search with none marks it invalid, focuses it and does not call `onSearch`; picking an airport or Clear removes the error. The form uses `noValidate` so there is one error style instead of the browser bubble.
- No form or schema library in the component library. Add Zod in the app layer when search filters reach a server action or API route, and reuse its schema to set `invalid`.

## Alternatives considered
- `react-hook-form`: every field would need `register` or `Controller`, tying components to one library, for a form with one required field.
- Zod in the components: validation rules belong with the data, not the UI.

## Consequences
- Screen readers hear "invalid entry" without a reason. Revisit with an associated message if a field needs to explain itself.
- Overnight time windows are still valid, so `TimeRangeField` is not marked invalid when `from` is after `to`.
