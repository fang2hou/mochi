# select

Selects one or more of 5 to 20 known options: pass an array to `options` (with optional tags and aligned columns of figures), or compose JSX children for groups, multiple values, and custom rows.

Not for: 2 to 4 short options (`segmented-control`), searchable lists (`combobox`), or commands (`menu`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz select
```

Files: `select.tsx`. Comes with: `badge`, `field-box`, `icon`, `option-list`, `part`, `portal-host`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Select`: `options?: readonly SelectOption<Value>[]`, `label?: string`, `value?: Value`, `defaultValue?: Value`, `onValueChange?: (value: Value) => void`, `name?: string`, `required?: boolean`, `placeholder?: string`, `columns?: OptionColumnsProps`, `size?: FieldSize`, `side?: OptionSide`, `align?: OptionAlign`, `sideOffset?: number`, `disabled?: boolean`, `className?: string`, `style?: CSSProperties`, `menuClassName?: string`; plus the props of Base UI `Select.Root`
  - `options`: A plain list. Groups, several values and rows of your own are written as children instead. The `items` of Base UI only name the values of such children.
  - `onValueChange`: Also told when the option already chosen is chosen again.
  - `name`: The name in a form.
  - `columns`: With these the menu is a table: what the figures are per, then the name of each figure.
- `SelectTrigger`: `size?: FieldSize`, `leading?: ReactNode`, `className?: string`; plus the props of Base UI `Select.Trigger`
- `SelectValue`: `className?: string`; plus the props of Base UI `Select.Value`
- `SelectContent`: `side?: OptionSide`, `align?: OptionAlign`, `sideOffset?: number`, `columns?: OptionColumnsProps`, `container?: PortalContainer`, `className?: string`; plus the props of Base UI `Select.Popup`
  - `columns`: The menu becomes a table: each item brings one of its `cells` for every name.
- `SelectItem`: `className?: string`, `icon?: LucideIcon`, `iconColor?: IconColor`, `tag?: ReactNode`, `description?: ReactNode`, `cells?: readonly string[]`; plus the props of Base UI `Select.Item`
  - `iconColor`: The colour of a maker or a product, which its icon has while the option is chosen.
  - `tag`: A badge or a short text after the label.
  - `description`: A second line under the label.
  - `cells`: One figure for each column of the head.
- `SelectGroup`: `className?: string`; plus the props of Base UI `Select.Group`
- `SelectGroupLabel`: `className?: string`; plus the props of Base UI `Select.GroupLabel`
- `SelectSeparator`: `className?: string`; plus the props of Base UI `Select.Separator`

## Types

- `SelectOption`: `{ value: Value; label: string; icon?: LucideIcon; iconColor?: IconColor; tag?: string; description?: string; disabled?: boolean; cells?: readonly string[] }`
- `IconColor`: `Hex | readonly [Hex, Hex, ...Hex[]] | "theme"`
- `OptionColumnsProps`: `{ unit?: string; names: readonly string[] }`
- `FieldSize`: `"large" | "regular" | "small" | "compact"`
- `OptionSide`: `"top" | "bottom" | "left" | "right"`
- `OptionAlign`: `"start" | "center" | "end"`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
<Select
  label="Timeframe"
  defaultValue="week"
  options={[
    { value: "week", label: "Weekly" },
    { value: "month", label: "Monthly" },
  ]}
/>

<Select items={{ week: "Weekly", month: "Monthly" }} defaultValue="week">
  <SelectTrigger aria-label="Timeframe">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="week">Weekly</SelectItem>
    <SelectItem value="month">Monthly</SelectItem>
  </SelectContent>
</Select>
```
