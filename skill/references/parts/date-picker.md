# date-picker

A date in a form, or a first and a last day in one field with `mode="range"`. Takes `unavailable` and `dayNote` like `calendar`.

Not for: times of the day (`time-picker`).

```sh
npx @fang2hou/mochi@latest add date-picker
```

Files: `date-picker.tsx`. Comes with: `calendar`, `calendar-days`, `locale`, `picker-field`, `time-format`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `DatePicker`: plus the props of `<button>`
  - `min?: string`: The earliest selectable date in ISO format, such as `2026-04-01`.
  - `max?: string`: The latest selectable date in ISO format, such as `2026-04-30`.
  - `unavailable?: (day: string) => boolean`: Returns `true` for booked or blocked dates, keeping them visible but unselectable except as the checkout date of a stay counted in nights.
  - `dayNote?: (day: string) => string | undefined`: Returns a short annotation shown under a date cell, such as a nightly rate.
  - `clearable?: boolean`: Shows a button to clear the current selection.
  - `weekStart?: Weekday`: The first day of the week, starting at 0 for Sunday. Defaults to the locale convention.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
  - `label: string`: The accessible name of the field and its popup when no `FieldLabel` is present.
  - `placeholder?: string`: Text shown in the field when nothing is selected.
  - `name?: string`: The field name submitted with form data.
  - `required?: boolean`: Requires a value before the form can be submitted.
  - `invalid?: boolean`: Marks the control as invalid visually and for screen readers.
  - `mode?: "single" | "range"`: Enables start-and-end date selection with `range`, displaying two months side by side when space permits.
  - `unit?: RangeUnit`: How ranges are counted: `nights` measures arrival to departure (minimum one night), while `days` includes both endpoints.
  - `value?: string | DayRange`: The controlled start and end dates.
  - `defaultValue?: string | DayRange`: The initial start and end dates, when uncontrolled.
  - `onValueChange?: (value: string) => void | (value: DayRange) => void`: Called once both dates are selected, or with empty dates when cleared.
  - `onChange?: (value: string) => void | (value: DayRange) => void`: Deprecated alias for `onValueChange`.

## Sample

```tsx
import { DatePicker } from "./date-picker";

<DatePicker
  label="Due date"
  value={date}
  onValueChange={setDate}
  style={{ width: 200 }}
/>;
```
