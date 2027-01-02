# segmented-control

One of 2 to 4 visible short options, like a view, mode, or period.

Not for: full content panels (`tabs`), or multi-select (`toggle`).

```sh
npx @fang2hou/mochi@latest add segmented-control
```

Files: `segmented-control.tsx`. Comes with: `icon`, `segment-forms`, `segment-layout`, `segment-name`, `segmented`, `selection-indicator`, `skeleton`, `use-form-value`, `use-sideways-wheel`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `SegmentedControl`
  - `label: string`: The accessible name describing the selection.
  - `options: readonly SegmentedOption<Value>[]`: The ordered options, each with a `value`, a `label`, and an optional icon or short label.
  - `value?: Value | undefined`: The controlled input value. Update it in `onValueChange`.
  - `defaultValue?: Value`: The initial input value, when uncontrolled.
  - `onValueChange?: (value: Value) => void`: Called with the next value whenever the selection changes.
  - `name?: string`: The field name submitted with form data.
  - `required?: boolean`: Requires a value before the form can be submitted.
  - `size?: SegmentedSize`: Use `regular` in most layouts, `large` for top-level page navigation, or `compact` in toolbars and panels.
  - `fill?: boolean`: Expands the control to fill the available width rather than sizing to its labels.
  - `widths?: SegmentWidths`: Column sizing mode: `equal` matches every item to the widest one, while `own` sizes each item to its label. Use `own` when label lengths vary widely.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `wheelSideways?: boolean`: Maps vertical mouse wheel movement to horizontal scrolling.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
  - `iconOnly?: boolean`: Displays only the icons while keeping labels accessible to screen readers and visible in tooltips.
  - `shorten?: SegmentShortening`: Controls which labels collapse to their short form until hovered: `auto` when space runs out, `others` for unselected items, or `all`.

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
