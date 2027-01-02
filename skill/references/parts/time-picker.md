# time-picker

One time of the day in a form, written "09:30", or with `mode="range"` a start and an end in one field; the end keeps the length and may be on the next day. `min`, `max` and `step` set the list, `unavailable` marks times that are taken, and with `inline` the times stand open in the page.

Not for: a free time in several calendars (`availability`).

```sh
npx @fang2hou/mochi@latest add time-picker
```

Files: `time-picker.tsx`, `time-picker.css`. Comes with: `button`, `field-box`, `form-value`, `icon`, `is-composing`, `locale`, `part`, `picker-field`, `popover`, `time-column`, `time-format`, `time-slots`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `TimePicker`: plus the props of `<button>`
  - `step?: number`: The minutes from one time to the next.
  - `min?: string`: The first time that can be chosen, as `09:00`.
  - `max?: string`: The last time that can be chosen, as `18:00`.
  - `unavailable?: (time: string) => boolean`: Says which times are taken. They stay in view and cannot be chosen; only a range may end at one.
  - `inline?: boolean`: Shows the times open in the page, such as beside a calendar, instead of behind a field.
  - `clearable?: boolean`: Shows the button that empties the choice.
  - `clearLabel?: string`: Your own words for the button that empties the choice.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
  - `label: string`: The name of the field, where no `FieldLabel` gives one, and of what it opens.
  - `placeholder?: string`: What stands in the field while nothing is chosen.
  - `name?: string`: The name under which the form sends the value.
  - `required?: boolean`: Has to be filled in before the form can be sent.
  - `invalid?: boolean`: Marks the value as wrong, also for a screen reader.
  - `mode?: "single" | "range"`: `range` asks for a start and an end, sent as `10:00/11:30`. An end before the start is on the next day.
  - `value?: string | ClockRange`: The start and the end, where the app keeps them.
  - `defaultValue?: string | ClockRange`: The start and the end it begins with.
  - `onValueChange?: (value: string) => void | (value: ClockRange) => void`: Called at every choice with both times, or with two empty ones when the range is cleared.
  - `startLabel?: string`: Your own words for the start.
  - `endLabel?: string`: Your own words for the end.
  - `nextDayLabel?: string`: Your own words for an end that is on the next day.

## Types

- `ClockRange`: `{ start: string; end: string }`

## Sample

```tsx
<TimePicker label="Start time" defaultValue="09:30" />

<TimePicker
  mode="range"
  label="Meeting"
  defaultValue={{ start: "10:00", end: "11:30" }}
/>
```
