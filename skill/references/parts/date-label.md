# date-label

A date in words with its weekday.

```sh
npx @fang2hou/mochi@latest add date-label
```

Files: `date-label.tsx`, `date-label.css`. Comes with: `calendar-days`, `part`, `time-format`, `time-zone`, `ui-text`, `use-time-zone`.

## Components

- `DateLabel`: plus the props of `<time>`
  - `at: number`: The timestamp to format, in milliseconds since the Unix epoch.
  - `size?: "regular" | "small"`: `small` fits inline in a row or line of text; `regular` is for standalone display.
  - `year?: boolean`: Includes the year in the formatted date.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
- `WeekdayBadge`: plus the props of `<span>`
  - `weekday: number`: The day of the week from 0 for Sunday, matching `Date.getDay()`.
  - `size?: "regular" | "small"`: `small` fits inline in a row or line of text; `regular` is for standalone display.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.

## Sample

```tsx
import { DateLabel } from "./date-label";

<DateLabel at={at} />;
```
