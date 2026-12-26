# metadata

Facts or figures side by side in one line, told apart by space and weight (`InlineMeta`, `InlineCounts`), or each with its name in two columns (`DescriptionList`).

Not for: a state (`badge`), columns that line up from row to row (`list`, `table`), the figures a page is about (`stat-tile`).

```sh
npx shadcn@latest add fang2hou/mochi/metadata
```

Files: `metadata.tsx`, `metadata.css`. Comes with: `part`.

## Components

- `InlineMeta`: `items: readonly ReactNode[]`, `uniform?: boolean`; plus the props of `<span>`
  - `uniform`: None leads: all in one weight, as in the quiet line below a title.
- `InlineCounts`: `items: readonly (readonly [label: ReactNode, value: ReactNode])[]`; plus the props of `<span>`
- `DescriptionList`: `items: readonly (readonly [name: string, value: ReactNode])[]`; plus the props of `<dl>`

## Sample

```tsx
import { InlineMeta } from "./metadata";

<InlineMeta items={["Maya Reed", "Planning", "London"]} />;
```
