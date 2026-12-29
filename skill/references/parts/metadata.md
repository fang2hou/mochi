# metadata

Single-line facts or counts distinguished by spacing and weight (`InlineMeta`, `InlineCounts`), or two-column key-value pairs (`DescriptionList`).

Not for: status (`badge`), aligned multi-row columns (`list`, `table`), or headline page metrics (`stat-tile`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz metadata
```

Files: `metadata.tsx`, `metadata.css`. Comes with: `part`, `whole-numbers`.

## Components

- `InlineMeta`: `items: readonly ReactNode[]`, `uniform?: boolean`; plus the props of `<span>`
  - `uniform`: None leads: all in one weight, as in the quiet line below a title.
- `InlineCounts`: `items: readonly (readonly [label: ReactNode, value: ReactNode])[]`; plus the props of `<span>`
- `DescriptionList`: `items: readonly (readonly [ name: string, value: ReactNode, note?: ReactNode, ])[]`, `layout?: "columns" | "stacked"`; plus the props of `<dl>`
  - `items`: The note stands beside the name, such as the type of a parameter.
  - `layout`: `stacked` for values that are a text or have fields of their own: each stands below its name, over the whole width.

## Sample

```tsx
import { InlineMeta } from "./metadata";

<InlineMeta items={["Maya Reed", "Planning", "Boston"]} />;
```
