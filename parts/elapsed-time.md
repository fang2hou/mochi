# elapsed-time

Live timer counting up from a start time, formatted as a clock with seconds or as whole minutes with `unit="minutes"`.

```sh
npx @fang2hou/mochi@latest add elapsed-time
```

Files: `elapsed-time.tsx`. Comes with: `part`, `seen`, `time-format`, `ui-text`.

## Components

- `ElapsedTime`: plus the props of `<span>`
  - `since: number`: The start timestamp to count up from, in milliseconds since the Unix epoch.
  - `until?: number`: The timestamp at which counting stops, such as when paused. By default, the timer keeps running.
  - `unit?: "seconds" | "minutes"`: `seconds` for a live ticking clock, or `minutes` for whole minutes such as 12 min.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.

## Sample

```tsx
import { ElapsedTime } from "./elapsed-time";

<ElapsedTime since={since} />;
```
