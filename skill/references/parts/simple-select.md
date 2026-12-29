# simple-select

Data-driven `select` from an options array, with aligned columns of metrics.

Not for: options needing custom layout (`select`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz simple-select
```

Files: `simple-select.tsx`. Comes with: `badge`, `field-box`, `icon`, `option-list`, `select`, `use-form-value`. npm: `lucide-react@^1.91.0`.

## Components

- `SimpleSelect`: `label: string`, `value?: Value | undefined`, `defaultValue?: Value`, `options: readonly SimpleSelectOption<Value>[]`, `onValueChange?: (value: Value) => void`, `name?: string`, `required?: boolean`, `placeholder?: string`, `columns?: OptionColumnsProps`, `size?: FieldSize`, `side?: OptionSide`, `align?: OptionAlign`, `sideOffset?: number`, `disabled?: boolean`, `className?: string`, `style?: CSSProperties`, `menuClassName?: string`
  - `onValueChange`: Also told when the option already chosen is chosen again.
  - `name`: The name in a form.
  - `columns`: With these the menu is a table: what the figures are per, then the name of each figure.

## Types

- `SimpleSelectOption`: `{ value: Value; label: string; icon?: LucideIcon; iconColor?: IconColor; tag?: string; description?: string; disabled?: boolean; cells?: readonly string[] }`
- `IconColor`: `Hex | readonly [Hex, Hex, ...Hex[]] | "theme"`
- `OptionColumnsProps`: `{ unit?: string; names: readonly string[] }`
- `FieldSize`: `"large" | "regular" | "small" | "compact"`
- `OptionSide`: `"top" | "bottom" | "left" | "right"`
- `OptionAlign`: `"start" | "center" | "end"`

## Sample

```tsx
import { SimpleSelect } from "./simple-select";

<SimpleSelect
  label="Location"
  value={room}
  onValueChange={setRoom}
  options={rooms}
/>;
```
