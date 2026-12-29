# review-strip

Progress and previous/next steps through the few values that need a look in a long form. `useReview` holds what is checked for the `agent-field`s below.

Not for: progress of a running task (`progress`), or steps of the agent (`agent-steps`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz review-strip
```

Files: `review-strip.tsx`, `review-strip.css`. Comes with: `button`, `feedback`, `icon`, `locale`, `part`, `review-state`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ReviewStrip`: `items: readonly ReviewItem[]`, `checks: Checks`, `current?: string`, `onCurrentChange?: (id: string) => void`, `label?: string`, `doneText?: string`, `previousLabel?: string`, `nextLabel?: string`; plus the props of `<div>`
  - `items`: Everything the agent filled in, in the order of the page.

Also exports: `useReview({ items, checks: given, onChecksChange, }: ReviewOptions): Review`.

## Types

- `ReviewItem`: `{ id: string; asks: boolean; group?: string }`
- `Checks`: `Readonly<Record<string, Check>>`

## Sample

```tsx
import { ReviewStrip } from "./review-strip";

<ReviewStrip
  items={supplier}
  checks={checks}
  current={current}
  onCurrentChange={goTo}
/>;
```
