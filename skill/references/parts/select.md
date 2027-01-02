# select

Selects one or more of 5 to 20 known options: pass an array to `options` (with optional tags and aligned columns of figures), or compose JSX children for groups, multiple values, and custom rows.

Not for: 2 to 4 short options (`segmented-control`), searchable lists (`combobox`), or commands (`menu`).

```sh
npx @fang2hou/mochi@latest add select
```

Files: `select.tsx`. Comes with: `badge`, `field-box`, `icon`, `option-list`, `part`, `portal-host`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Select](https://base-ui.com/react/components/select).

## Components

- `Select`: plus the props of Base UI [`Select.Root`](https://base-ui.com/react/components/select#root)
  - `options?: readonly SelectOption<Value>[]`: Options for a flat list. Render groups, multi-column values, or custom rows as children instead.
  - `label?: string`: The accessible name of the select when no visible label is rendered.
  - `value?: Value`: The controlled input value. Update it in `onValueChange`.
  - `defaultValue?: Value`: The initial input value, when uncontrolled.
  - `onValueChange?: (value: Value) => void`: Called with the selected value, including when reselecting the current value.
  - `name?: string`: The field name submitted with form data.
  - `required?: boolean`: Requires a value before the form can be submitted.
  - `placeholder?: string`: Text shown in the field when nothing is selected.
  - `columns?: OptionColumnsProps`: Formats the popup menu as a table, specifying the unit description followed by column headers.
  - `size?: FieldSize`: Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and tables.
  - `side?: OptionSide`: Preferred side of the trigger to open on, flipping automatically when space is insufficient.
  - `align?: OptionAlign`: Alignment along the trigger edge, or centered.
  - `sideOffset?: number`: Gap between the trigger and popup, in pixels.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
  - `menuClassName?: string`: CSS classes added to the popup menu.
  - `open?: boolean`, from Base UI: Whether the select popup is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the select popup is initially open.
  - `modal?: boolean`, from Base UI: Determines if the select enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Select.Root.OpenChangeEventDetails) => void`, from Base UI: Event handler called when the select popup is opened or closed.
  - `multiple?: boolean`, from Base UI: Whether multiple items can be selected.
- `SelectTrigger`: plus the props of Base UI [`Select.Trigger`](https://base-ui.com/react/components/select#trigger)
  - `size?: FieldSize`: Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and tables.
  - `leading?: ReactNode`: Content placed before the input text, such as an icon.
  - `className?: string`: Adds CSS classes to the root element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `SelectValue`: plus the props of Base UI [`Select.Value`](https://base-ui.com/react/components/select#value)
  - `className?: string`: Adds CSS classes to the root element.
- `SelectContent`: plus the props of Base UI [`Select.Popup`](https://base-ui.com/react/components/select#popup)
  - `side?: OptionSide`: Preferred side of the trigger to open on, flipping automatically when space is insufficient.
  - `align?: OptionAlign`: Alignment along the trigger edge, or centered.
  - `sideOffset?: number`: Gap between the trigger and popup, in pixels.
  - `columns?: OptionColumnsProps`: Formats the popup menu as a table where each item renders one of its `cells` per column.
  - `container?: PortalContainer`: The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`.
  - `className?: string`: Adds CSS classes to the root element.
- `SelectItem`: plus the props of Base UI [`Select.Item`](https://base-ui.com/react/components/select#item)
  - `className?: string`: Adds CSS classes to the root element.
  - `icon?: LucideIcon`: Icon displayed before the option label.
  - `iconColor?: IconColor`: Brand or product color applied to the icon while the option is selected.
  - `tag?: ReactNode`: Badge or short annotation placed after the label.
  - `description?: ReactNode`: Secondary description line below the label.
  - `cells?: readonly string[]`: Formatted values matching each column in the header.
  - `value?: any`, from Base UI: A unique value that identifies this select item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `SelectGroup`: plus the props of Base UI [`Select.Group`](https://base-ui.com/react/components/select#group)
  - `className?: string`: Adds CSS classes to the root element.
- `SelectGroupLabel`: plus the props of Base UI [`Select.GroupLabel`](https://base-ui.com/react/components/select#grouplabel)
  - `className?: string`: Adds CSS classes to the root element.
- `SelectSeparator`: plus the props of Base UI [`Select.Separator`](https://base-ui.com/react/components/select#separator)
  - `className?: string`: Adds CSS classes to the root element.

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
