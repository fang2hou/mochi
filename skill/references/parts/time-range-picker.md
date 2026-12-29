# time-range-picker

Start and end time picker within a single day.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz time-range-picker
```

Files: `time-range-picker.tsx`, `time-range-picker.css`. Comes with: `locale`, `part`, `scroll-area`, `time-format`, `time-slots`, `ui-text`.

## Components

- `TimeRangePicker`: `range: TimeRange`, `unselected?: boolean`, `onChange: (range: TimeRange) => void`, `startLabel?: string`, `endLabel?: string`, `locale?: string`; plus the props of `<div>`
  - `unselected`: The range only says where the columns open; nothing is selected yet.
  - `locale`: For a part in another language than the page; without it the language of the page holds.

## Types

- `TimeRange`: `{ start: number; end: number }`

## Sample

```tsx
import { TimeRangePicker } from "./time-range-picker";

<TimeRangePicker range={range} onChange={setRange} style={{ height: 280 }} />;
```
