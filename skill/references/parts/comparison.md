# comparison

Two to four things side by side in what tells them apart; what they have in common is folded away, and a value nobody gave says so. Values can be nodes, `true` and `false` are a check and a dash, `group` puts rows under a heading, and `stickyHead` keeps the names in view.

Not for: rows of data to sort or select (`data-table`), or facts about one thing (`metadata`).

```sh
npx @fang2hou/mochi@latest add comparison
```

Files: `comparison.tsx`, `comparison.css`. Comes with: `collapsible`, `icon`, `locale`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Comparison`: plus the props of `<div>`
  - `label: string`: What is compared, for a screen reader.
  - `items: readonly ComparedItem[]`: The two to four things to compare, in the order of their columns.
  - `rows: readonly ComparedRow[]`: What they are compared in, each row with a value for every item and, if you like, its group.
  - `current?: string`: The id of the item that is chosen; its column has a ground.
  - `stickyHead?: boolean`: Keeps the names of the items in view while the rows scroll by. `--comparison-top` says how much lies over them there.
  - `unknownText?: string`: Your own words for a value that is not known.
  - `yesText?: string`: Your own words for a value that is `true`.
  - `noText?: string`: Your own words for a value that is `false`.
  - `alikeText?: (count: number) => string`: Writes the line under which the rows that are alike are folded away, from their number.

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
