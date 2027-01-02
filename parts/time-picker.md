# time-picker

One time of the day in a form, written "09:30", or with `mode="range"` a start and an end in one field; the end keeps the length and may be on the next day. `min`, `max` and `step` set the list, `unavailable` marks times that are taken, and with `inline` the times stand open in the page.

Not for: a free time in several calendars (`availability`).

```sh
npx @fang2hou/mochi@latest add time-picker
```

Files: `time-picker.tsx`, `time-picker.css`. Comes with: `button`, `field-box`, `form-value`, `icon`, `is-composing`, `locale`, `part`, `picker-field`, `popover`, `time-column`, `time-format`, `time-slots`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `TimePicker`: plus the props of `<button>`
  - `step?: number`: The interval between consecutive time slots, in minutes.
  - `min?: string`: The earliest selectable time, formatted as `09:00`.
  - `max?: string`: The latest selectable time, formatted as `18:00`.
  - `unavailable?: (time: string) => boolean`: Marks matching times as booked; they remain visible and unselectable, except as the end of a range.
  - `inline?: boolean`: Renders the time list directly on the page, such as beside a calendar, rather than inside a popup.
  - `clearable?: boolean`: Shows a button to clear the current selection.
  - `clearLabel?: string`: Overrides the default label of the clear button.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
  - `label: string`: The accessible name of the field and its popup when no `FieldLabel` is present.
  - `placeholder?: string`: Text shown in the field when nothing is selected.
  - `name?: string`: The field name submitted with form data.
  - `required?: boolean`: Requires a value before the form can be submitted.
  - `invalid?: boolean`: Marks the control as invalid visually and for screen readers.
  - `mode?: "single" | "range"`: Pass `range` to select start and end times formatted as `10:00/11:30`; an end earlier than the start wraps to the next day.
  - `value?: string | ClockRange`: The controlled start and end times.
  - `defaultValue?: string | ClockRange`: The initial start and end times, when uncontrolled.
  - `onValueChange?: (value: string) => void | (value: ClockRange) => void`: Called on each selection with both times, or with two empty strings when cleared.
  - `startLabel?: string`: Overrides the default text for the start time.
  - `endLabel?: string`: Overrides the default text for the end time.
  - `nextDayLabel?: string`: Overrides the default text indicating an end time on the next day.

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
