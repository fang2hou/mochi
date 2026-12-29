# time-picker

One time of the day in a form, written "09:30", or with `mode="range"` a start and an end in one field; the end keeps the length and may be on the next day. `min`, `max` and `step` set the list, `unavailable` marks times that are taken, and with `inline` the times stand open in the page.

Not for: a free time in several calendars (`availability`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz time-picker
```

Files: `time-picker.tsx`, `time-picker.css`. Comes with: `button`, `field-box`, `form-value`, `icon`, `is-composing`, `locale`, `part`, `picker-field`, `popover`, `time-column`, `time-format`, `time-slots`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `TimePicker`: `step?: number`, `min?: string`, `max?: string`, `unavailable?: (time: string) => boolean`, `inline?: boolean`, `clearable?: boolean`, `clearLabel?: string`, `locale?: string`, `label: string`, `placeholder?: string`, `name?: string`, `required?: boolean`, `invalid?: boolean`, `mode?: "single" | "range"`, `value?: string | ClockRange`, `defaultValue?: string | ClockRange`, `onValueChange?: (value: string) => void | (value: ClockRange) => void`, `startLabel?: string`, `endLabel?: string`, `nextDayLabel?: string`; plus the props of `<button>`
  - `step`: The minutes from one time to the next.
  - `unavailable`: A time that is taken: it stays in view and cannot be chosen, and no range goes across it. One may end there.
  - `inline`: The times stand open in the page, such as beside a calendar, and no field opens them.
  - `locale`: For a part in another language than the page; without it the language of the page holds.
  - `label`: Its name where no `FieldLabel` gives one, and part of the name of what opens.
  - `name`: The name in a form.
  - `mode`: A start and an end. An end that is not after the start is on the next day. A form is sent "10:00/11:30".
  - `value`: Times are written "09:30", from "00:00" to "23:59"; an empty string is no time. A form is sent the same.
  - `onValueChange`: Called at every choice, always with both times, or with two empty ones when the range is cleared.
  - `nextDayLabel`: Stands before an end that is on the next day.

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
