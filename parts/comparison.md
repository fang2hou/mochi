# comparison

Two to four things side by side in what tells them apart; what they have in common is folded away, and a value nobody gave says so. Values can be nodes, `true` and `false` are a check and a dash, `group` puts rows under a heading, and `stickyHead` keeps the names in view.

Not for: rows of data to sort or select (`data-table`), or facts about one thing (`metadata`).

```sh
npx @fang2hou/mochi@latest add comparison
```

Files: `comparison.tsx`, `comparison.css`. Comes with: `collapsible`, `icon`, `locale`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Comparison`: plus the props of `<div>`
  - `label: string`: Accessible name describing what is being compared. Read by screen readers.
  - `items: readonly ComparedItem[]`: Two to four items to compare, ordered from left to right as columns.
  - `rows: readonly ComparedRow[]`: Feature rows comparing values across every item, optionally organized by group.
  - `current?: string`: Identifier of the highlighted item, shading its column background.
  - `stickyHead?: boolean`: Pins item headers while scrolling rows; set `--comparison-top` to offset for fixed headers above.
  - `unknownText?: string`: Overrides the default text for missing or unknown values.
  - `yesText?: string`: Overrides the default text for `true` boolean values.
  - `noText?: string`: Overrides the default text for `false` boolean values.
  - `alikeText?: (count: number) => string`: Formats the toggle label that collapses identical rows, given the matching row count.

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
