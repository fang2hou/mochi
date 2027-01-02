# date-label

A date in words with its weekday.

```sh
npx @fang2hou/mochi@latest add date-label
```

Files: `date-label.tsx`, `date-label.css`. Comes with: `calendar-days`, `part`, `time-format`, `time-zone`, `ui-text`, `use-time-zone`.

## Components

- `DateLabel`: plus the props of `<time>`
  - `at: number`: The moment to write, in milliseconds since 1970.
  - `size?: "regular" | "small"`: `small` stands in a row or a line of text, `regular` by itself.
  - `year?: boolean`: Writes the year as well.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Without it that of the reader holds, which a server does not know.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
- `WeekdayBadge`: plus the props of `<span>`
  - `weekday: number`: The day of the week, from 0 for Sunday, as in `Date.getDay()`.
  - `size?: "regular" | "small"`: `small` stands in a row or a line of text, `regular` by itself.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.

## Sample

```tsx
import { DateLabel } from "./date-label";

<DateLabel at={at} />;
```
