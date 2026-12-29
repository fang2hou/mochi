# time-picker

One time of the day in a form, written "09:30". `min`, `max` and `step` set the list, and `unavailable` marks times that are taken.

Not for: a start with an end (`time-range-picker`), or a free time in several calendars (`availability`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz time-picker
```

Files: `time-picker.tsx`, `time-picker.css`. Comes with: `button`, `locale`, `picker-field`, `time-column`, `time-format`, `time-slots`, `ui-text`, `use-form-value`. npm: `lucide-react@^1.91.0`.

## Components

- `TimePicker`: `value?: string | undefined`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `step?: number`, `min?: string`, `max?: string`, `unavailable?: (time: string) => boolean`, `clearable?: boolean`, `clearLabel?: string`, `locale?: string`, `label: string`, `placeholder?: string`, `name?: string`, `required?: boolean`, `invalid?: boolean`; plus the props of `<button>`
  - `value`: Times are written "09:30", from "00:00" to "23:59"; an empty string is no time. A form is sent the same.
  - `step`: The minutes from one time to the next.
  - `unavailable`: A time that is taken: it stays in view and cannot be chosen.
  - `locale`: For a part in another language than the page; without it the language of the page holds.
  - `label`: Its name where no `FieldLabel` gives one, and part of the name of what opens.
  - `name`: The name in a form.

## Sample

```tsx
import { TimePicker } from "./time-picker";

<TimePicker label="Start time" style={{ width: 180 }} />;
```
