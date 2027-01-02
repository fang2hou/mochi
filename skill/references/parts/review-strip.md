# review-strip

Progress and previous/next steps through the few values that need a look in a long form. `useReview` holds what is checked for the `agent-field`s below.

Not for: progress of a running task (`progress`), or steps of the agent (`agent-steps`).

```sh
npx @fang2hou/mochi@latest add review-strip
```

Files: `review-strip.tsx`, `review-strip.css`. Comes with: `button`, `feedback`, `icon`, `locale`, `part`, `review-state`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ReviewStrip`: plus the props of `<div>`
  - `items: readonly ReviewItem[]`: All fields populated by the agent, in page order.
  - `checks: Checks`: The review status of each value, keyed by item ID.
  - `current?: string`: The ID of the currently focused value.
  - `onCurrentChange?: (id: string) => void`: Called with the ID of the target value when navigating. Omit it to hide the previous and next buttons.
  - `label?: string`: Overrides the default accessible name.
  - `doneText?: string`: Overrides the default text for the status line once all items are reviewed.
  - `previousLabel?: string`: Overrides the default label of the previous button.
  - `nextLabel?: string`: Overrides the default label of the next button.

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
