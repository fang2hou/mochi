# elapsed-time

Live timer from a start time.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz elapsed-time
```

Files: `elapsed-time.tsx`. Comes with: `part`, `seen`, `time-format`, `ui-text`.

## Components

- `ElapsedTime`: `since: number`, `until?: number`, `locale?: string`; plus the props of `<span>`
  - `until`: The moment the time stands still, such as a pause; without it the label ticks.
  - `locale`: For a part in another language than the page; without it the language of the page holds.

## Sample

```tsx
import { ElapsedTime } from "./elapsed-time";

<ElapsedTime since={since} />;
```
