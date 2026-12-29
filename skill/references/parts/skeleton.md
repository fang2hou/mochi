# skeleton

Loading placeholders. `SkeletonShape` matches the height of text blocks, lists, tables, cards, or charts inside a `SkeletonGroup` (announced once to screen readers), animated with `ContentTransition`. `Skeleton` is a bare bar for a single word, an image, or a custom layout.

Not for: pending button actions (`feedback`), or unshaped loading (`spinner`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz skeleton skeleton-shape
```

Files: `skeleton.tsx`, `skeleton.css`, `skeleton-shape.tsx`, `skeleton-shape.css`. Comes with: `part`, `rest-unseen`, `announcement`, `card`, `list`, `table`, `ui-text`, `use-joined-ref`.

## Components

- `SkeletonGroup`: `label?: string`; plus the props of `<div>`
  - `label`: What a screen reader says once, when the skeleton comes.
- `SkeletonShape`: `shape: "text" | "row" | "table" | "card" | "chart"`, `count?: number`, `columns?: readonly string[]`, `height?: number`; plus the props of `<div>`
  - `count`: Lines of a text or a card, rows of a list or a table, bars of a chart.
  - `columns`: The widths of the columns of a table; "auto" shares what is left.
  - `height`: Of a chart, in pixels.
- `Skeleton`: `width?: number | string`, `height?: number`, `line?: number | string`, `radius?: "text" | "tag" | "button" | "full"`; plus the props of `<span>`
  - `width`: A number is pixels; a string is any CSS length.
  - `line`: The line box the bar stands in for, so a skeleton line is exactly as tall as the text it replaces.

Also exports: `useSettling()`, `replacesSkeleton`.

## Sample

```tsx
import { SkeletonGroup, SkeletonShape } from "./skeleton-shape";

<SkeletonGroup style={{ width: 360 }}>
  <SkeletonShape shape="row" />
</SkeletonGroup>;
```
