# segmented-control

One of 2 to 4 visible short options, like a view, mode, or period.

Not for: full content panels (`tabs`), or multi-select (`toggle`).

```sh
npx @fang2hou/mochi@latest add segmented-control
```

Files: `segmented-control.tsx`. Comes with: `icon`, `segment-forms`, `segment-layout`, `segment-name`, `segmented`, `selection-indicator`, `skeleton`, `use-form-value`, `use-sideways-wheel`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `SegmentedControl`: `label: string`, `options: readonly SegmentedOption<Value>[]`, `value?: Value | undefined`, `defaultValue?: Value`, `onValueChange?: (value: Value) => void`, `name?: string`, `required?: boolean`, `size?: SegmentedSize`, `fill?: boolean`, `widths?: SegmentWidths`, `disabled?: boolean`, `wheelSideways?: boolean`, `className?: string`, `style?: CSSProperties`, `iconOnly?: boolean`, `shorten?: SegmentShortening`
  - `name`: The name in a form.
  - `fill`: Takes the whole width instead of what the labels need.
  - `widths`: Each item as wide as its own name instead of the widest: for names of clearly unequal length.
  - `wheelSideways`: An ordinary wheel, which only goes up and down, moves the row where it is wider than its room.
  - `shorten`: Which options stand there in their short form until they are pointed at or have the focus: all of them once there is no room for the names, all but the chosen one, or all.

## Types

- `SegmentedOption`: `OptionBase<Value> & (OptionWithText | OptionWithIcon | OptionWithShortIcon)`
- `OptionBase`: `{ value: Value; label: string; count?: number | "loading"; disabled?: boolean }`
- `OptionWithText`: `{ icon?: undefined; iconColor?: undefined; short?: string }`
- `OptionWithIcon`: `{ icon: LucideIcon | undefined; iconColor?: IconColor | undefined; short?: string }`
- `IconColor`: `Hex | readonly [Hex, Hex, ...Hex[]] | "theme"`
- `OptionWithShortIcon`: `{ icon?: undefined; iconColor?: IconColor | undefined; short: LucideIcon }`
- `SegmentedSize`: `"large" | "regular" | "compact"`
- `SegmentWidths`: `"equal" | "own"`
- `SegmentShortening`: `"never" | "auto" | "others" | "all"`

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
