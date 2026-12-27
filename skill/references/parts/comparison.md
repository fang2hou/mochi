# comparison

Two or three things side by side in what tells them apart; what they have in common is folded away, and a value nobody gave says so.

Not for: rows of data to sort or select (`data-table`), or facts about one thing (`metadata`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/comparison
```

Files: `comparison.tsx`, `comparison.css`. Comes with: `collapsible`, `locale`, `part`, `ui-text`.

## Components

- `Comparison`: `label: string`, `items: readonly ComparedItem[]`, `rows: readonly ComparedRow[]`, `current?: string`, `unknownText?: string`, `alikeText?: (count: number) => string`; plus the props of `<div>`
  - `items`: Two or three, in the order of the columns.
  - `current`: The one that is chosen; its column has a ground.

## Types

- `ComparedItem`: `{ id: string; label: string; picture?: ReactNode }`
- `ComparedRow`: `{ id: string; label: string; values: Readonly<Record<string, string | undefined>>; best?: string }`

## Sample

```tsx
import { Comparison } from "./comparison";

<Comparison
  style={{ width: 520 }}
  label="Desk lamps"
  current="dome"
  items={[
    { id: "arm", label: "Long Arm" },
    { id: "dome", label: "Little Dome" },
    { id: "clip", label: "Clip Lamp" },
  ]}
  rows={[
    {
      id: "brightness",
      label: "Brightness",
      values: { arm: "900 lm", dome: "600 lm", clip: "250 lm" },
      best: "arm",
    },
    {
      id: "price",
      label: "Price",
      values: { arm: "$64", dome: "$42", clip: "$29" },
      best: "clip",
    },
  ]}
/>;
```
