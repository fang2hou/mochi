# metadata

Single-line facts or counts distinguished by spacing and weight (`InlineMeta`, `InlineCounts`), or two-column key-value pairs (`DescriptionList`).

Not for: status (`badge`), aligned multi-row columns (`list`, `table`), or headline page metrics (`stat-tile`).

```sh
npx @fang2hou/mochi@latest add metadata
```

Files: `metadata.tsx`, `metadata.css`. Comes with: `part`, `whole-numbers`.

## Components

- `InlineMeta`: plus the props of `<span>`
  - `items: readonly ReactNode[]`: Metadata items shown inline; the first item is bold unless `uniform` is set.
  - `uniform?: boolean`: Renders all items at equal font weight. Use it for peer facts of equal importance.
- `InlineCounts`: plus the props of `<span>`
  - `items: readonly (readonly [label: ReactNode, value: ReactNode])[]`: Stat pairs, each given as a `[label, value]` tuple.
- `DescriptionList`: plus the props of `<dl>`
  - `items: readonly (readonly [ name: string, value: ReactNode, note?: ReactNode, ])[]`: Key-value entries, each with a name, value, and optional note underneath.
  - `layout?: "columns" | "stacked"`: `columns` places labels in a dedicated left column; `stacked` places each value beneath its label.

## Sample

```tsx
import { InlineMeta } from "./metadata";

<InlineMeta items={["Maya Reed", "Planning", "Boston"]} />;
```
