# elapsed-time

Live timer counting up from a start time, formatted as a clock with seconds or as whole minutes with `unit="minutes"`.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz elapsed-time
```

Files: `elapsed-time.tsx`. Comes with: `part`, `seen`, `time-format`, `ui-text`.

## Components

- `ElapsedTime`: `since: number`, `until?: number`, `unit?: "seconds" | "minutes"`, `locale?: string`; plus the props of `<span>`
  - `until`: The moment the time stands still, such as a pause; without it the label ticks.
  - `unit`: A clock with seconds, or whole minutes as words, such as 12 min.
  - `locale`: For a part in another language than the page; without it the language of the page holds.

## Sample

```tsx
import { ElapsedTime } from "./elapsed-time";

<ElapsedTime since={since} />;
```
