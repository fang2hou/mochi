# calendar

Inline month calendar with localized month and weekday names, week start, and days off via `<html lang>`, `UiTextProvider`, or `locale`. `mode="range"` takes `{ from, to }`, calls `onValueChange` once both days are chosen, and shows two months where there is room. `unavailable` marks days that are taken, which no range crosses; with `unit="nights"` a stay may end on the day the next guest arrives. `dayNote` puts a price or a word under a day.

Not for: a date in a form (`date-picker`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz calendar
```

Files: `calendar.tsx`, `calendar.css`. Comes with: `button`, `calendar-days`, `form-value`, `icon`, `part`, `press`, `time-format`, `together`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `Calendar`: `dayRef?: Ref<HTMLButtonElement>`, `previousLabel?: string`, `nextLabel?: string`, `todayLabel?: string`, `clearLabel?: string`, `min?: string`, `max?: string`, `unavailable?: (day: string) => boolean`, `dayNote?: (day: string) => string | undefined`, `clearable?: boolean`, `weekStart?: Weekday`, `locale?: string`, `name?: string`, `required?: boolean`, `invalid?: boolean`, `disabled?: boolean`, `mode?: "single" | "range"`, `unit?: RangeUnit`, `value?: string | DayRange`, `defaultValue?: string | DayRange`, `onValueChange?: (value: string) => void | (value: DayRange) => void`, `onChange?: (value: string) => void | (value: DayRange) => void`; plus the props of `<div>`
  - `dayRef`: The one day the Tab key reaches, for whoever opens the calendar and moves the focus into it.
  - `unavailable`: A day that is taken: it stays in view, cannot be chosen, and no range goes across it. Of nights it is the one that begins on this day, so a stay may still end there.
  - `dayNote`: A few letters below the day, such as its price.
  - `locale`: For a part in another language than the page; without it the language of the page holds.
  - `mode`: A first and a last day. Two months stand side by side where there is room.
  - `unit`: `nights` for a stay: from the day one arrives to the day one leaves, one night at least.
  - `value`: Dates are written "2026-12-07"; an empty string is no date.
  - `onValueChange`: Called once both days are chosen, or with two empty ones when the range is cleared.
- `CalendarSheet`: `isRange: boolean`, `unit?: RangeUnit | undefined`, `days: DayRange`, `onDays: (days: DayRange) => void`, `min?: string`, `max?: string`, `unavailable?: (day: string) => boolean`, `dayNote?: (day: string) => string | undefined`, `clearable?: boolean`, `weekStart?: Weekday`, `locale?: string`, `dayRef?: Ref<HTMLButtonElement>`, `previousLabel?: string`, `nextLabel?: string`, `todayLabel?: string`, `clearLabel?: string`, `min?: string`, `max?: string`, `unavailable?: (day: string) => boolean`, `dayNote?: (day: string) => string | undefined`, `clearable?: boolean`, `weekStart?: Weekday`, `locale?: string`, `invalid?: boolean`, `disabled?: boolean`; plus the props of `<div>`
  - `unavailable`: A day that is taken: it stays in view, cannot be chosen, and no range goes across it. Of nights it is the one that begins on this day, so a stay may still end there.
  - `dayNote`: A few letters below the day, such as its price.
  - `locale`: For a part in another language than the page; without it the language of the page holds.
  - `dayRef`: The one day the Tab key reaches, for whoever opens the calendar and moves the focus into it.
  - `unavailable`: A day that is taken: it stays in view, cannot be chosen, and no range goes across it. Of nights it is the one that begins on this day, so a stay may still end there.
  - `dayNote`: A few letters below the day, such as its price.
  - `locale`: For a part in another language than the page; without it the language of the page holds.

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
