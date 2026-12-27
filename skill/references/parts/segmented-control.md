# segmented-control

One of 2 to 4 visible short options, like a view, mode, or period.

Not for: full content panels (`tabs`), or multi-select (`toggle-group`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/segmented-control
```

Files: `segmented-control.tsx`. Comes with: `icon`, `segment-layout`, `segmented`, `selection-indicator`, `skeleton`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `SegmentedControl`: `label: string`, `options: readonly SegmentedOption<Value>[]`, `value: Value | undefined`, `onValueChange: (value: Value) => void`, `size?: SegmentedSize`, `fill?: boolean`, `widths?: SegmentWidths`, `iconOnly?: boolean`, `disabled?: boolean`, `className?: string`, `style?: CSSProperties`
  - `fill`: Takes the whole width instead of what the labels need.
  - `widths`: Each item as wide as its own name instead of the widest: for names of clearly unequal length.

## Types

- `SegmentedOption`: `{ value: Value; label: string; icon?: LucideIcon; count?: number | "loading"; disabled?: boolean }`
- `SegmentedSize`: `"large" | "regular" | "compact"`
- `SegmentWidths`: `"equal" | "own"`

## Sample

```tsx
import { SegmentedControl } from "./segmented-control";

<SegmentedControl
  disabled
  label="Period"
  options={[
    { value: "day", label: "Day" },
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
  ]}
  value="week"
  onValueChange={() => undefined}
/>;
```
