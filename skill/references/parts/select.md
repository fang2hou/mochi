# select

Selects one or more of 5 to 20 known options: pass an array to `options` (with optional tags and aligned columns of figures), or compose JSX children for groups, multiple values, and custom rows.

Not for: 2 to 4 short options (`segmented-control`), searchable lists (`combobox`), or commands (`menu`).

```sh
npx @fang2hou/mochi@latest add select
```

Files: `select.tsx`. Comes with: `badge`, `field-box`, `icon`, `option-list`, `part`, `portal-host`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Select](https://base-ui.com/react/components/select).

## Components

- `Select`: `options?: readonly SelectOption<Value>[]`, `label?: string`, `value?: Value`, `defaultValue?: Value`, `onValueChange?: (value: Value) => void`, `name?: string`, `required?: boolean`, `placeholder?: string`, `columns?: OptionColumnsProps`, `size?: FieldSize`, `side?: OptionSide`, `align?: OptionAlign`, `sideOffset?: number`, `disabled?: boolean`, `className?: string`, `style?: CSSProperties`, `menuClassName?: string`; plus the props of Base UI [`Select.Root`](https://base-ui.com/react/components/select#root)
  - `options`: A plain list. Groups, several values and rows of your own are written as children instead. The `items` of Base UI only name the values of such children.
  - `onValueChange`: Also told when the option already chosen is chosen again.
  - `name`: The name in a form.
  - `columns`: With these the menu is a table: what the figures are per, then the name of each figure.
  - `open?: boolean`, from Base UI: Whether the select popup is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the select popup is initially open.
  - `modal?: boolean`, from Base UI: Determines if the select enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Select.Root.OpenChangeEventDetails) => void`, from Base UI: Event handler called when the select popup is opened or closed.
  - `multiple?: boolean`, from Base UI: Whether multiple items can be selected.
- `SelectTrigger`: `size?: FieldSize`, `leading?: ReactNode`, `className?: string`; plus the props of Base UI [`Select.Trigger`](https://base-ui.com/react/components/select#trigger)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `SelectValue`: `className?: string`; plus the props of Base UI [`Select.Value`](https://base-ui.com/react/components/select#value)
- `SelectContent`: `side?: OptionSide`, `align?: OptionAlign`, `sideOffset?: number`, `columns?: OptionColumnsProps`, `container?: PortalContainer`, `className?: string`; plus the props of Base UI [`Select.Popup`](https://base-ui.com/react/components/select#popup)
  - `columns`: The menu becomes a table: each item brings one of its `cells` for every name.
- `SelectItem`: `className?: string`, `icon?: LucideIcon`, `iconColor?: IconColor`, `tag?: ReactNode`, `description?: ReactNode`, `cells?: readonly string[]`; plus the props of Base UI [`Select.Item`](https://base-ui.com/react/components/select#item)
  - `iconColor`: The colour of a maker or a product, which its icon has while the option is chosen.
  - `tag`: A badge or a short text after the label.
  - `description`: A second line under the label.
  - `cells`: One figure for each column of the head.
  - `value?: any`, from Base UI: A unique value that identifies this select item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `SelectGroup`: `className?: string`; plus the props of Base UI [`Select.Group`](https://base-ui.com/react/components/select#group)
- `SelectGroupLabel`: `className?: string`; plus the props of Base UI [`Select.GroupLabel`](https://base-ui.com/react/components/select#grouplabel)
- `SelectSeparator`: `className?: string`; plus the props of Base UI [`Select.Separator`](https://base-ui.com/react/components/select#separator)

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
