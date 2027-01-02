# date-picker

A date in a form, or a first and a last day in one field with `mode="range"`. Takes `unavailable` and `dayNote` like `calendar`.

Not for: times of the day (`time-picker`).

```sh
npx @fang2hou/mochi@latest add date-picker
```

Files: `date-picker.tsx`. Comes with: `calendar`, `calendar-days`, `locale`, `picker-field`, `time-format`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `DatePicker`: plus the props of `<button>`
  - `min?: string`: The first day that can be chosen, as `2026-04-01`.
  - `max?: string`: The last day that can be chosen, as `2026-04-30`.
  - `unavailable?: (day: string) => boolean`: Says which days are taken. They stay in view and cannot be chosen; only a stay counted in nights may end on one.
  - `dayNote?: (day: string) => string | undefined`: A few letters below each day, such as its price.
  - `clearable?: boolean`: Shows the button that empties the choice.
  - `weekStart?: Weekday`: The first day of the week, from 0 for Sunday. Without it the language decides.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
  - `label: string`: The name of the field, where no `FieldLabel` gives one, and of what it opens.
  - `placeholder?: string`: What stands in the field while nothing is chosen.
  - `name?: string`: The name under which the form sends the value.
  - `required?: boolean`: Has to be filled in before the form can be sent.
  - `invalid?: boolean`: Marks the value as wrong, also for a screen reader.
  - `mode?: "single" | "range"`: `range` asks for a first and a last day. Two months stand side by side where there is room.
  - `unit?: RangeUnit`: `nights` counts a stay from the day of arrival to the day of departure, one night at least; `days` counts both days.
  - `value?: string | DayRange`: The first and the last day, where the app keeps them.
  - `defaultValue?: string | DayRange`: The first and the last day it begins with.
  - `onValueChange?: (value: string) => void | (value: DayRange) => void`: Called once both days are chosen, or with two empty ones when the range is cleared.
  - `onChange?: (value: string) => void | (value: DayRange) => void`: The former name of `onValueChange`.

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
