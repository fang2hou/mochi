# date-picker

A date in a form, or a first and a last day in one field with `mode="range"`. Takes `unavailable` and `dayNote` like `calendar`.

Not for: a time of the day (`time-picker`), or a start and an end on one day (`time-range-picker`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz date-picker
```

Files: `date-picker.tsx`. Comes with: `calendar`, `calendar-days`, `locale`, `picker-field`, `time-format`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `DatePicker`: `min?: string`, `max?: string`, `unavailable?: (day: string) => boolean`, `dayNote?: (day: string) => string | undefined`, `clearable?: boolean`, `weekStart?: Weekday`, `locale?: string`, `label: string`, `placeholder?: string`, `name?: string`, `required?: boolean`, `invalid?: boolean`, `mode?: "single" | "range"`, `unit?: RangeUnit`, `value?: string | DayRange`, `defaultValue?: string | DayRange`, `onValueChange?: (value: string) => void | (value: DayRange) => void`, `onChange?: (value: string) => void | (value: DayRange) => void`; plus the props of `<button>`
  - `unavailable`: A day that is taken: it stays in view, cannot be chosen, and no range goes across it. Of nights it is the one that begins on this day, so a stay may still end there.
  - `dayNote`: A few letters below the day, such as its price.
  - `locale`: For a part in another language than the page; without it the language of the page holds.
  - `label`: Its name where no `FieldLabel` gives one, and part of the name of what opens.
  - `name`: The name in a form.
  - `mode`: A first and a last day. Two months stand side by side where there is room.
  - `unit`: `nights` for a stay: from the day one arrives to the day one leaves, one night at least.
  - `value`: Dates are written "2026-12-07"; an empty string is no date.
  - `onValueChange`: Called once both days are chosen, or with two empty ones when the range is cleared.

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
