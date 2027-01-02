# calendar

Inline month calendar with localized month and weekday names, week start, and days off via `<html lang>`, `UiTextProvider`, or `locale`. `mode="range"` takes `{ from, to }`, calls `onValueChange` once both days are chosen, and shows two months where there is room. `unavailable` marks days that are taken, which no range crosses; with `unit="nights"` a stay may end on the day the next guest arrives. `dayNote` puts a price or a word under a day.

Not for: a date in a form (`date-picker`).

```sh
npx @fang2hou/mochi@latest add calendar
```

Files: `calendar.tsx`, `calendar.css`. Comes with: `button`, `calendar-days`, `form-value`, `icon`, `part`, `press`, `time-format`, `together`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `Calendar`: plus the props of `<div>`
  - `dayRef?: Ref<HTMLButtonElement>`: Ref attached to the currently tabbable day button for programmatic focus.
  - `previousLabel?: string`: Overrides the default label of the previous month button.
  - `nextLabel?: string`: Overrides the default label of the next month button.
  - `todayLabel?: string`: Overrides the default label of the button that jumps to today.
  - `clearLabel?: string`: Overrides the default label of the clear button.
  - `min?: string`: The earliest selectable date in ISO format, such as `2026-04-01`.
  - `max?: string`: The latest selectable date in ISO format, such as `2026-04-30`.
  - `unavailable?: (day: string) => boolean`: Returns `true` for booked or blocked dates, keeping them visible but unselectable except as the checkout date of a stay counted in nights.
  - `dayNote?: (day: string) => string | undefined`: Returns a short annotation shown under a date cell, such as a nightly rate.
  - `clearable?: boolean`: Shows a button to clear the current selection.
  - `weekStart?: Weekday`: The first day of the week, starting at 0 for Sunday. Defaults to the locale convention.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
  - `name?: string`: The field name submitted with form data.
  - `required?: boolean`: Requires a value before the form can be submitted.
  - `invalid?: boolean`: Marks the control as invalid visually and for screen readers.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `mode?: "single" | "range"`: Enables start-and-end date selection with `range`, displaying two months side by side when space permits.
  - `unit?: RangeUnit`: How ranges are counted: `nights` measures arrival to departure (minimum one night), while `days` includes both endpoints.
  - `value?: string | DayRange`: The controlled start and end dates.
  - `defaultValue?: string | DayRange`: The initial start and end dates, when uncontrolled.
  - `onValueChange?: (value: string) => void | (value: DayRange) => void`: Called once both dates are selected, or with empty dates when cleared.
  - `onChange?: (value: string) => void | (value: DayRange) => void`: Deprecated alias for `onValueChange`.
- `CalendarSheet`: plus the props of `<div>`
  - `isRange: boolean`: Enables date range selection instead of a single date.
  - `unit?: RangeUnit | undefined`: The range counting mode: `days` for inclusive dates, or `nights` for arrival-to-departure stays.
  - `days: DayRange`: The selected date range; single-date selections set `from` and `to` to the same date.
  - `onDays: (days: DayRange) => void`: Called with the updated start and end dates on every selection.
  - `min?: string`: The earliest selectable date in ISO format, such as `2026-04-01`.
  - `max?: string`: The latest selectable date in ISO format, such as `2026-04-30`.
  - `unavailable?: (day: string) => boolean`: Returns `true` for booked or blocked dates, keeping them visible but unselectable except as the checkout date of a stay counted in nights.
  - `dayNote?: (day: string) => string | undefined`: Returns a short annotation shown under a date cell, such as a nightly rate.
  - `clearable?: boolean`: Shows a button to clear the current selection.
  - `weekStart?: Weekday`: The first day of the week, starting at 0 for Sunday. Defaults to the locale convention.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
  - `dayRef?: Ref<HTMLButtonElement>`: Ref attached to the currently tabbable day button for programmatic focus.
  - `previousLabel?: string`: Overrides the default label of the previous month button.
  - `nextLabel?: string`: Overrides the default label of the next month button.
  - `todayLabel?: string`: Overrides the default label of the button that jumps to today.
  - `clearLabel?: string`: Overrides the default label of the clear button.
  - `min?: string`: The earliest selectable date in ISO format, such as `2026-04-01`.
  - `max?: string`: The latest selectable date in ISO format, such as `2026-04-30`.
  - `unavailable?: (day: string) => boolean`: Returns `true` for booked or blocked dates, keeping them visible but unselectable except as the checkout date of a stay counted in nights.
  - `dayNote?: (day: string) => string | undefined`: Returns a short annotation shown under a date cell, such as a nightly rate.
  - `clearable?: boolean`: Shows a button to clear the current selection.
  - `weekStart?: Weekday`: The first day of the week, starting at 0 for Sunday. Defaults to the locale convention.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
  - `invalid?: boolean`: Marks the control as invalid visually and for screen readers.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.

Also exports: `sentDays`, `useDays( { mode, value, defaultValue, onValueChange, onChange, }: DayChoice | RangeChoice, given?: Ref<HTMLElement>, )`.

## Types

- `Weekday`: `0 | 1 | 2 | 3 | 4 | 5 | 6`
- `RangeUnit`: `"days" | "nights"`
- `DayRange`: `{ from: string; to: string }`

## Sample

```tsx
import { Calendar } from "./calendar";

<Calendar value={date} onValueChange={setDate} />;
```
