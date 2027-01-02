# review-strip

Progress and previous/next steps through the few values that need a look in a long form. `useReview` holds what is checked for the `agent-field`s below.

Not for: progress of a running task (`progress`), or steps of the agent (`agent-steps`).

```sh
npx @fang2hou/mochi@latest add review-strip
```

Files: `review-strip.tsx`, `review-strip.css`. Comes with: `button`, `feedback`, `icon`, `locale`, `part`, `review-state`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ReviewStrip`: plus the props of `<div>`
  - `items: readonly ReviewItem[]`: Everything the agent filled in, in the order of the page.
  - `checks: Checks`: What has been checked so far, by the id of the value.
  - `current?: string`: The id of the value one is at.
  - `onCurrentChange?: (id: string) => void`: Called with the id of the value to go to. Without it the buttons to the sides are not there.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `doneText?: string`: Your own words for the line once everything is checked.
  - `previousLabel?: string`: Your own words for the button to the value before.
  - `nextLabel?: string`: Your own words for the button to the next value.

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
