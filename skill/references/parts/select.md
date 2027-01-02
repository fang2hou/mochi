# select

Selects one or more of 5 to 20 known options: pass an array to `options` (with optional tags and aligned columns of figures), or compose JSX children for groups, multiple values, and custom rows.

Not for: 2 to 4 short options (`segmented-control`), searchable lists (`combobox`), or commands (`menu`).

```sh
npx @fang2hou/mochi@latest add select
```

Files: `select.tsx`. Comes with: `badge`, `field-box`, `icon`, `option-list`, `part`, `portal-host`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Select](https://base-ui.com/react/components/select).

## Components

- `Select`: plus the props of Base UI [`Select.Root`](https://base-ui.com/react/components/select#root)
  - `options?: readonly SelectOption<Value>[]`: The options of a plain list. Write groups, several values and rows of your own as children instead.
  - `label?: string`: The name of the field, for a screen reader, where no label stands beside it.
  - `value?: Value`: The value, where the app keeps it. Change it in `onValueChange`.
  - `defaultValue?: Value`: The value it begins with; from then on it keeps it itself.
  - `onValueChange?: (value: Value) => void`: Called with the value that was chosen, also when it is the one chosen already.
  - `name?: string`: The name under which the form sends the value.
  - `required?: boolean`: Has to be filled in before the form can be sent.
  - `placeholder?: string`: What stands in the field while nothing is chosen.
  - `columns?: OptionColumnsProps`: Makes the menu a table: what the figures are per, then the name of each figure.
  - `size?: FieldSize`: `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables.
  - `side?: OptionSide`: The side it opens on. Where it has no room there, it takes the other one.
  - `align?: OptionAlign`: The edge of the trigger it lines up with, or its middle.
  - `sideOffset?: number`: The distance to the trigger, in pixels.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
  - `menuClassName?: string`: Adds classes to the menu.
  - `open?: boolean`, from Base UI: Whether the select popup is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the select popup is initially open.
  - `modal?: boolean`, from Base UI: Determines if the select enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Select.Root.OpenChangeEventDetails) => void`, from Base UI: Event handler called when the select popup is opened or closed.
  - `multiple?: boolean`, from Base UI: Whether multiple items can be selected.
- `SelectTrigger`: plus the props of Base UI [`Select.Trigger`](https://base-ui.com/react/components/select#trigger)
  - `size?: FieldSize`: `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables.
  - `leading?: ReactNode`: Before the text, such as an icon.
  - `className?: string`: Adds classes to its outermost element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `SelectValue`: plus the props of Base UI [`Select.Value`](https://base-ui.com/react/components/select#value)
  - `className?: string`: Adds classes to its outermost element.
- `SelectContent`: plus the props of Base UI [`Select.Popup`](https://base-ui.com/react/components/select#popup)
  - `side?: OptionSide`: The side it opens on. Where it has no room there, it takes the other one.
  - `align?: OptionAlign`: The edge of the trigger it lines up with, or its middle.
  - `sideOffset?: number`: The distance to the trigger, in pixels.
  - `columns?: OptionColumnsProps`: Makes the menu a table, in which each item brings one of its `cells` for every name.
  - `container?: PortalContainer`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.
  - `className?: string`: Adds classes to its outermost element.
- `SelectItem`: plus the props of Base UI [`Select.Item`](https://base-ui.com/react/components/select#item)
  - `className?: string`: Adds classes to its outermost element.
  - `icon?: LucideIcon`: The icon before the label.
  - `iconColor?: IconColor`: The colour of a maker or a product, which the icon has while the option is chosen.
  - `tag?: ReactNode`: A badge or a short text after the label.
  - `description?: ReactNode`: A second line under the label.
  - `cells?: readonly string[]`: One figure for each column of the head.
  - `value?: any`, from Base UI: A unique value that identifies this select item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `SelectGroup`: plus the props of Base UI [`Select.Group`](https://base-ui.com/react/components/select#group)
  - `className?: string`: Adds classes to its outermost element.
- `SelectGroupLabel`: plus the props of Base UI [`Select.GroupLabel`](https://base-ui.com/react/components/select#grouplabel)
  - `className?: string`: Adds classes to its outermost element.
- `SelectSeparator`: plus the props of Base UI [`Select.Separator`](https://base-ui.com/react/components/select#separator)
  - `className?: string`: Adds classes to its outermost element.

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
