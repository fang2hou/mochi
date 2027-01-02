# metadata

Single-line facts or counts distinguished by spacing and weight (`InlineMeta`, `InlineCounts`), or two-column key-value pairs (`DescriptionList`).

Not for: status (`badge`), aligned multi-row columns (`list`, `table`), or headline page metrics (`stat-tile`).

```sh
npx @fang2hou/mochi@latest add metadata
```

Files: `metadata.tsx`, `metadata.css`. Comes with: `part`, `whole-numbers`.

## Components

- `InlineMeta`: plus the props of `<span>`
  - `items: readonly ReactNode[]`: The facts side by side. The first leads in bold unless they are `uniform`.
  - `uniform?: boolean`: Gives all facts the same weight, for facts of equal rank.
- `InlineCounts`: plus the props of `<span>`
  - `items: readonly (readonly [label: ReactNode, value: ReactNode])[]`: The figures, each as a pair of label and value.
- `DescriptionList`: plus the props of `<dl>`
  - `items: readonly (readonly [ name: string, value: ReactNode, note?: ReactNode, ])[]`: The facts, each as a name, its value and, if you like, a note below.
  - `layout?: "columns" | "stacked"`: `columns` puts the names in a column of their own, `stacked` puts each value below its name.

## Sample

```tsx
import { InlineMeta } from "./metadata";

<InlineMeta items={["Maya Reed", "Planning", "Boston"]} />;
```
