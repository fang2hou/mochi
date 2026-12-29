# date-picker

A date in a form, or a first and a last day in one field with `mode="range"`. Takes `unavailable` and `dayNote` like `calendar`.

Not for: times of a day (`time-range-picker`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz date-picker
```

Files: `date-picker.tsx`, `date-picker.css`. Comes with: `calendar`, `calendar-days`, `icon`, `locale`, `part`, `popover`, `time-format`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `DatePicker`: `label: string`, `placeholder?: string`, `min?: string`, `max?: string`, `unavailable?: (day: string) => boolean`, `dayNote?: (day: string) => string | undefined`, `clearable?: boolean`, `weekStart?: Weekday`, `locale?: string`, `mode?: "single" | "range"`, `unit?: RangeUnit`, `value: string | DayRange`, `onChange: (value: string) => void | (value: DayRange) => void`; plus the props of `<button>`
  - `unavailable`: A day that is taken: it stays in view, cannot be chosen, and no range goes across it. Of nights it is the one that begins on this day, so a stay may still end there.
  - `dayNote`: A few letters below the day, such as its price.
  - `locale`: For a part in another language than the page; without it the language of the page holds.
  - `mode`: A first and a last day. Two months stand side by side where there is room.
  - `unit`: `nights` for a stay: from the day one arrives to the day one leaves, one night at least.
  - `value`: Dates are written "2026-12-07"; an empty string is no date.
  - `onChange`: Called once both days are chosen, or with two empty ones when the range is cleared.

## Sample

```tsx
import { DatePicker } from "./date-picker";

<DatePicker
  label="Due date"
  value={date}
  onChange={setDate}
  style={{ width: 200 }}
/>;
```
