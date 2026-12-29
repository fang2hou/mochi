# skeleton-shape

Height-matched loading placeholders for text blocks, lists, tables, cards, or charts inside a `SkeletonGroup` (announced once to screen readers), animated via `ContentTransition`.

Not for: a single value (`skeleton`), pending button actions (`feedback`), or unshaped loading (`spinner`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz skeleton-shape
```

Files: `skeleton-shape.tsx`, `skeleton-shape.css`. Comes with: `announcement`, `card`, `list`, `part`, `skeleton`, `table`, `ui-text`, `use-joined-ref`.

## Components

- `SkeletonGroup`: `label?: string`; plus the props of `<div>`
  - `label`: What a screen reader says once, when the skeleton comes.
- `SkeletonShape`: `shape: "text" | "row" | "table" | "card" | "chart"`, `count?: number`, `columns?: readonly string[]`, `height?: number`; plus the props of `<div>`
  - `count`: Lines of a text or a card, rows of a list or a table, bars of a chart.
  - `columns`: The widths of the columns of a table; "auto" shares what is left.
  - `height`: Of a chart, in pixels.

## Sample

```tsx
import { SkeletonGroup, SkeletonShape } from "./skeleton-shape";

<SkeletonGroup style={{ width: 360 }}>
  <SkeletonShape shape="row" />
</SkeletonGroup>;
```
