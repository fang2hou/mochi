# skeleton

Loading placeholder bar sized to a single word, image, or button.

Not for: text blocks, lists, tables, cards, or charts (`skeleton-shape`), or button actions (`feedback`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz skeleton
```

Files: `skeleton.tsx`, `skeleton.css`. Comes with: `part`, `rest-unseen`.

## Components

- `Skeleton`: `width?: number | string`, `height?: number`, `line?: number | string`, `radius?: "text" | "tag" | "button" | "full"`; plus the props of `<span>`
  - `width`: A number is pixels; a string is any CSS length.
  - `line`: The line box the bar stands in for, so a skeleton line is exactly as tall as the text it replaces.

Also exports: `useSettling()`, `replacesSkeleton`.

## Sample

```tsx
import { Skeleton } from "./skeleton";

<Skeleton width={180} height={12} line="var(--leading-body)" />;
```
