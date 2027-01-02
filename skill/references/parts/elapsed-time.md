# elapsed-time

Live timer counting up from a start time, formatted as a clock with seconds or as whole minutes with `unit="minutes"`.

```sh
npx @fang2hou/mochi@latest add elapsed-time
```

Files: `elapsed-time.tsx`. Comes with: `part`, `seen`, `time-format`, `ui-text`.

## Components

- `ElapsedTime`: plus the props of `<span>`
  - `since: number`: The moment it counts from, in milliseconds since 1970.
  - `until?: number`: The moment the time stands still, such as a pause. Without it the clock runs.
  - `unit?: "seconds" | "minutes"`: `seconds` for a running clock, `minutes` for whole minutes in words, such as 12 min.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.

## Sample

```tsx
import { ElapsedTime } from "./elapsed-time";

<ElapsedTime since={since} />;
```
