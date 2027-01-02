# skeleton

Loading placeholders. `SkeletonShape` matches the height of text blocks, lists, tables, cards, or charts inside a `SkeletonGroup` (announced once to screen readers), animated with `ContentTransition`. `Skeleton` is a bare bar for a single word, an image, or a custom layout.

Not for: pending button actions (`feedback`), or unshaped loading (`spinner`).

```sh
npx @fang2hou/mochi@latest add skeleton skeleton-shape
```

Files: `skeleton.tsx`, `skeleton.css`, `skeleton-shape.tsx`, `skeleton-shape.css`. Comes with: `part`, `rest-unseen`, `announcement`, `card`, `list`, `table`, `ui-text`, `use-joined-ref`.

## Components

- `SkeletonGroup`: plus the props of `<div>`
  - `label?: string`: The status message announced once by screen readers when the skeleton appears.
- `SkeletonShape`: plus the props of `<div>`
  - `shape: "text" | "row" | "table" | "card" | "chart"`: The UI pattern to approximate: lines of `text`, a list `row`, a `table`, a `card`, or a `chart`.
  - `count?: number`: The number of repeated elements: lines in text or a card, rows in a list or table, or bars in a chart.
  - `columns?: readonly string[]`: Column widths for a table skeleton; `auto` distributes remaining space.
  - `height?: number`: The chart skeleton height, in pixels.
- `Skeleton`: plus the props of `<span>`
  - `width?: number | string`: The width, in pixels or any CSS length.
  - `height?: number`: The bar height, in pixels.
  - `line?: number | string`: The line-height of the text being replaced, preserving exact vertical spacing.
  - `radius?: "text" | "tag" | "button" | "full"`: Corner rounding matched to the target element: `text`, `tag`, `button`, or `full` for a circle.

Also exports: `useSettling()`, `replacesSkeleton`.

## Sample

```tsx
import { SkeletonGroup, SkeletonShape } from "./skeleton-shape";

<SkeletonGroup style={{ width: 360 }}>
  <SkeletonShape shape="row" />
</SkeletonGroup>;
```
