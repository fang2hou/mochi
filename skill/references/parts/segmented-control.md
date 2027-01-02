# segmented-control

One of 2 to 4 visible short options, like a view, mode, or period.

Not for: full content panels (`tabs`), or multi-select (`toggle`).

```sh
npx @fang2hou/mochi@latest add segmented-control
```

Files: `segmented-control.tsx`. Comes with: `icon`, `segment-forms`, `segment-layout`, `segment-name`, `segmented`, `selection-indicator`, `skeleton`, `use-form-value`, `use-sideways-wheel`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `SegmentedControl`
  - `label: string`: What is chosen here, for a screen reader.
  - `options: readonly SegmentedOption<Value>[]`: The options in their order, each with its `value`, its `label` and, if you like, an icon or a short form.
  - `value?: Value | undefined`: The value, where the app keeps it. Change it in `onValueChange`.
  - `defaultValue?: Value`: The value it begins with; from then on it keeps it itself.
  - `onValueChange?: (value: Value) => void`: Called with the new value whenever it changes.
  - `name?: string`: The name under which the form sends the value.
  - `required?: boolean`: Has to be filled in before the form can be sent.
  - `size?: SegmentedSize`: `regular` in most places, `large` for a choice that leads a page, `compact` for bars and panels.
  - `fill?: boolean`: Takes the whole width instead of what the labels need.
  - `widths?: SegmentWidths`: `equal` makes all items as wide as the widest, `own` each as wide as its name, for names of clearly unequal length.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `wheelSideways?: boolean`: Lets an ordinary wheel, which only goes up and down, move it sideways too.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
  - `iconOnly?: boolean`: Shows only the icons. The labels are still read out and stand in the tooltips.
  - `shorten?: SegmentShortening`: Which names are shortened until they are pointed at: `auto` once there is no room, `others` all but the chosen one, or `all`.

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
