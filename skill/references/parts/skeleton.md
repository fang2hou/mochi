# skeleton

Loading placeholders. `SkeletonShape` matches the height of text blocks, lists, tables, cards, or charts inside a `SkeletonGroup` (announced once to screen readers), animated with `ContentTransition`. `Skeleton` is a bare bar for a single word, an image, or a custom layout.

Not for: pending button actions (`feedback`), or unshaped loading (`spinner`).

```sh
npx @fang2hou/mochi@latest add skeleton skeleton-shape
```

Files: `skeleton.tsx`, `skeleton.css`, `skeleton-shape.tsx`, `skeleton-shape.css`. Comes with: `part`, `rest-unseen`, `announcement`, `card`, `list`, `table`, `ui-text`, `use-joined-ref`.

## Components

- `SkeletonGroup`: plus the props of `<div>`
  - `label?: string`: What a screen reader says once when the skeleton comes.
- `SkeletonShape`: plus the props of `<div>`
  - `shape: "text" | "row" | "table" | "card" | "chart"`: The part it stands for: lines of `text`, a `row` of a list, a `table`, a `card` or a `chart`.
  - `count?: number`: How many there are: lines of a text or a card, rows of a list or a table, bars of a chart.
  - `columns?: readonly string[]`: The widths of the columns of a table; `auto` shares what is left.
  - `height?: number`: The height of a chart, in pixels.
- `Skeleton`: plus the props of `<span>`
  - `width?: number | string`: The width, in pixels or as any CSS length.
  - `height?: number`: The height of the bar, in pixels.
  - `line?: number | string`: The height of the line it stands for, so that it takes as much room as the text that replaces it.
  - `radius?: "text" | "tag" | "button" | "full"`: The corners of what it stands for: `text`, a `tag`, a `button`, or `full` for a circle.

Also exports: `useSettling()`, `replacesSkeleton`.

## Sample

```tsx
import { SkeletonGroup, SkeletonShape } from "./skeleton-shape";

<SkeletonGroup style={{ width: 360 }}>
  <SkeletonShape shape="row" />
</SkeletonGroup>;
```
