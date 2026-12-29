# time-range-picker

Start and end time picker within a single day.

Not for: one single time (`time-picker`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz time-range-picker
```

Files: `time-range-picker.tsx`, `time-range-picker.css`. Comes with: `form-value`, `locale`, `part`, `time-column`, `time-format`, `time-slots`, `ui-text`, `use-form-value`, `use-time-zone`.

## Components

- `TimeRangePicker`: `value?: TimeRange | undefined`, `defaultValue?: TimeRange`, `onValueChange?: (value: TimeRange) => void`, `unselected?: boolean`, `name?: string`, `required?: boolean`, `invalid?: boolean`, `disabled?: boolean`, `range?: TimeRange`, `onChange?: (value: TimeRange) => void`, `startLabel?: string`, `endLabel?: string`, `timeZone?: string`, `locale?: string`; plus the props of `<div>`
  - `value`: Without one nothing is chosen yet, and the columns open in the morning of today.
  - `unselected`: The value only says where the columns open; nothing is selected yet.
  - `name`: The name in a form, which is sent "2026-12-07T09:00/2026-12-07T10:00".
  - `timeZone`: Such as "Asia/Tokyo"; without it the zone of the reader holds, which a server does not know.
  - `locale`: For a part in another language than the page; without it the language of the page holds.

## Types

- `TimeRange`: `{ start: number; end: number }`

## Sample

```tsx
import { TimeRangePicker } from "./time-range-picker";

<TimeRangePicker
  value={range}
  onValueChange={setRange}
  style={{ height: 280 }}
/>;
```
