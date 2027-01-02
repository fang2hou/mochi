# calendar

Inline month calendar with localized month and weekday names, week start, and days off via `<html lang>`, `UiTextProvider`, or `locale`. `mode="range"` takes `{ from, to }`, calls `onValueChange` once both days are chosen, and shows two months where there is room. `unavailable` marks days that are taken, which no range crosses; with `unit="nights"` a stay may end on the day the next guest arrives. `dayNote` puts a price or a word under a day.

Not for: a date in a form (`date-picker`).

```sh
npx @fang2hou/mochi@latest add calendar
```

Files: `calendar.tsx`, `calendar.css`. Comes with: `button`, `calendar-days`, `form-value`, `icon`, `part`, `press`, `time-format`, `together`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `Calendar`: plus the props of `<div>`
  - `dayRef?: Ref<HTMLButtonElement>`: Leads to the one day the Tab key reaches, to move the focus into the calendar.
  - `previousLabel?: string`: Your own words for the button to the previous month.
  - `nextLabel?: string`: Your own words for the button to the next month.
  - `todayLabel?: string`: Your own words for the button that goes to today.
  - `clearLabel?: string`: Your own words for the button that empties the choice.
  - `min?: string`: The first day that can be chosen, as `2026-04-01`.
  - `max?: string`: The last day that can be chosen, as `2026-04-30`.
  - `unavailable?: (day: string) => boolean`: Says which days are taken. They stay in view and cannot be chosen; only a stay counted in nights may end on one.
  - `dayNote?: (day: string) => string | undefined`: A few letters below each day, such as its price.
  - `clearable?: boolean`: Shows the button that empties the choice.
  - `weekStart?: Weekday`: The first day of the week, from 0 for Sunday. Without it the language decides.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
  - `name?: string`: The name under which the form sends the value.
  - `required?: boolean`: Has to be filled in before the form can be sent.
  - `invalid?: boolean`: Marks the value as wrong, also for a screen reader.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `mode?: "single" | "range"`: `range` asks for a first and a last day. Two months stand side by side where there is room.
  - `unit?: RangeUnit`: `nights` counts a stay from the day of arrival to the day of departure, one night at least; `days` counts both days.
  - `value?: string | DayRange`: The first and the last day, where the app keeps them.
  - `defaultValue?: string | DayRange`: The first and the last day it begins with.
  - `onValueChange?: (value: string) => void | (value: DayRange) => void`: Called once both days are chosen, or with two empty ones when the range is cleared.
  - `onChange?: (value: string) => void | (value: DayRange) => void`: The former name of `onValueChange`.
- `CalendarSheet`: plus the props of `<div>`
  - `isRange: boolean`: Chooses a first and a last day instead of one.
  - `unit?: RangeUnit | undefined`: What a range counts: `days`, or `nights` for a stay from the day of arrival to the day of departure.
  - `days: DayRange`: The days that are chosen; for a single day `from` and `to` are the same.
  - `onDays: (days: DayRange) => void`: Called with the first and the last day after every choice.
  - `min?: string`: The first day that can be chosen, as `2026-04-01`.
  - `max?: string`: The last day that can be chosen, as `2026-04-30`.
  - `unavailable?: (day: string) => boolean`: Says which days are taken. They stay in view and cannot be chosen; only a stay counted in nights may end on one.
  - `dayNote?: (day: string) => string | undefined`: A few letters below each day, such as its price.
  - `clearable?: boolean`: Shows the button that empties the choice.
  - `weekStart?: Weekday`: The first day of the week, from 0 for Sunday. Without it the language decides.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
  - `dayRef?: Ref<HTMLButtonElement>`: Leads to the one day the Tab key reaches, to move the focus into the calendar.
  - `previousLabel?: string`: Your own words for the button to the previous month.
  - `nextLabel?: string`: Your own words for the button to the next month.
  - `todayLabel?: string`: Your own words for the button that goes to today.
  - `clearLabel?: string`: Your own words for the button that empties the choice.
  - `min?: string`: The first day that can be chosen, as `2026-04-01`.
  - `max?: string`: The last day that can be chosen, as `2026-04-30`.
  - `unavailable?: (day: string) => boolean`: Says which days are taken. They stay in view and cannot be chosen; only a stay counted in nights may end on one.
  - `dayNote?: (day: string) => string | undefined`: A few letters below each day, such as its price.
  - `clearable?: boolean`: Shows the button that empties the choice.
  - `weekStart?: Weekday`: The first day of the week, from 0 for Sunday. Without it the language decides.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
  - `invalid?: boolean`: Marks the value as wrong, also for a screen reader.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.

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
