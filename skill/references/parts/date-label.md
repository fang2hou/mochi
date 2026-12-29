# date-label

A date in words with its weekday.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz date-label
```

Files: `date-label.tsx`, `date-label.css`. Comes with: `calendar-days`, `part`, `time-format`, `time-zone`, `ui-text`, `use-time-zone`.

## Components

- `DateLabel`: `at: number`, `size?: "regular" | "small"`, `year?: boolean`, `timeZone?: string`, `locale?: string`; plus the props of `<time>`
  - `timeZone`: Such as "Asia/Tokyo"; without it the zone of the reader holds, which a server does not know.
  - `locale`: For a part in another language than the page; without it the language of the page holds.
- `WeekdayBadge`: `weekday: number`, `size?: "regular" | "small"`, `locale?: string`; plus the props of `<span>`
  - `weekday`: 0 is Sunday, as in `Date.getDay()`.
  - `locale`: For a part in another language than the page; without it the language of the page holds.

## Sample

```tsx
import { DateLabel } from "./date-label";

<DateLabel at={at} />;
```
