# comparison

Two to four things side by side in what tells them apart; what they have in common is folded away, and a value nobody gave says so. Values can be nodes, `true` and `false` are a check and a dash, `group` puts rows under a heading, and `stickyHead` keeps the names in view.

Not for: rows of data to sort or select (`data-table`), or facts about one thing (`metadata`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz comparison
```

Files: `comparison.tsx`, `comparison.css`. Comes with: `collapsible`, `icon`, `locale`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Comparison`: `label: string`, `items: readonly ComparedItem[]`, `rows: readonly ComparedRow[]`, `current?: string`, `stickyHead?: boolean`, `unknownText?: string`, `yesText?: string`, `noText?: string`, `alikeText?: (count: number) => string`; plus the props of `<div>`
  - `items`: Two to four, in the order of the columns.
  - `current`: The one that is chosen; its column has a ground.
  - `stickyHead`: The names of the items stay in view while the rows scroll by. `--comparison-top` is what lies over them there, or `--sticky-top` for all parts of a page that stay in view.

## Types

- `ComparedItem`: `{ id: string; label: string; picture?: ReactNode }`
- `ComparedRow`: `{ id: string; label: string; values: Readonly<Record<string, ReactNode>>; best?: string; group?: string }`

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
