# combobox

Filtering many options by typing; multi-select renders chips. With `create` it also takes what is typed and in no list, such as the email address of a guest: the function returns the new value, or undefined where the text cannot be one. With `multiple`, a comma ends an entry and several can be pasted at once.

Not for: fewer than about 10 options (`select`).

```sh
npx @fang2hou/mochi@latest add combobox
```

Files: `combobox.tsx`, `combobox.css`. Comes with: `chip`, `chip-remove`, `field-box`, `icon`, `option-list`, `part`, `portal-host`, `press`, `typed-entries`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Combobox](https://base-ui.com/react/components/combobox).

## Components

- `Combobox`: plus the props of Base UI [`Combobox.Root`](https://base-ui.com/react/components/combobox#root)
  - `create?: (typed: string) => Value | undefined`: Converts custom typed input not in the list into a value, or returns `undefined` to reject it; commas commit entries in `multiple` mode.
  - `value?: readonly Value[] | Value | null`, from Base UI: The selected value of the combobox.
  - `defaultValue?: readonly Value[] | Value | null`, from Base UI: The uncontrolled selected value of the combobox when it's initially rendered.
  - `onValueChange?: (value: Value[] | Value | null, eventDetails: Combobox.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the selected value of the combobox changes.
  - `multiple?: boolean`, from Base UI: Whether multiple items can be selected.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxValue`
- `ComboboxCollection`
- `ComboboxInput`: plus the props of Base UI [`Combobox.Input`](https://base-ui.com/react/components/combobox#input)
  - `size?: FieldSize`: Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and tables.
  - `leading?: ReactNode`: Content placed before the input text, such as an icon.
  - `clearable?: boolean`: Shows a button to clear the current selection.
  - `clearLabel?: string`: Overrides the default label of the clear button.
  - `openLabel?: string`: Overrides the default label of the button that opens the popup.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: React.CSSProperties`: Inline styles applied to the root element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxChips`: plus the props of Base UI [`Combobox.Input`](https://base-ui.com/react/components/combobox#input)
  - `children: (values: readonly Value[]) => ReactNode`: Render function receiving the selected values and returning a `ComboboxChip` for each.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: React.CSSProperties`: Inline styles applied to the root element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxChip`: plus the props of Base UI [`Combobox.Chip`](https://base-ui.com/react/components/combobox#chip)
  - `removeLabel?: string`: Overrides the default label of the remove chip button.
  - `className?: string`: Adds CSS classes to the root element.
- `ComboboxTrigger`: plus the props of Base UI [`Combobox.Trigger`](https://base-ui.com/react/components/combobox#trigger)
  - `size?: FieldSize`: Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and tables.
  - `leading?: ReactNode`: Content placed before the input text, such as an icon.
  - `className?: string`: Adds CSS classes to the root element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxContent`: plus the props of Base UI [`Combobox.Popup`](https://base-ui.com/react/components/combobox#popup)
  - `children: React.ReactNode | (item: any, index: number) => React.ReactNode`: Option elements, or a render function returning a `ComboboxItem` for each item.
  - `side?: OptionSide`: Preferred side of the trigger to open on, flipping automatically when space is insufficient.
  - `align?: OptionAlign`: Alignment along the trigger edge, or centered.
  - `sideOffset?: number`: Gap between the trigger and popup, in pixels.
  - `search?: string`: Renders a filter input at the top of the popup using this string as its placeholder.
  - `empty?: ReactNode`: Content displayed when no options match; pass an empty string to suppress the popup for free-solo input.
  - `footer?: ReactNode`: Sticky footer below the scrolling options, such as a button to create a new entry.
  - `container?: PortalContainer`: The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`.
  - `className?: string`: Adds CSS classes to the root element.
- `ComboboxItem`: plus the props of Base UI [`Combobox.Item`](https://base-ui.com/react/components/combobox#item)
  - `className?: string`: Adds CSS classes to the root element.
  - `icon?: LucideIcon`: Icon displayed before the option label.
  - `iconColor?: IconColor`: Brand or product color applied to the icon while the option is selected.
  - `tag?: ReactNode`: Badge or short annotation placed after the label.
  - `description?: ReactNode`: Secondary description line below the label.
  - `value?: any`, from Base UI: A unique value that identifies this item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxGroup`: plus the props of Base UI [`Combobox.Group`](https://base-ui.com/react/components/combobox#group)
  - `className?: string`: Adds CSS classes to the root element.
- `ComboboxGroupLabel`: plus the props of Base UI [`Combobox.GroupLabel`](https://base-ui.com/react/components/combobox#grouplabel)
  - `className?: string`: Adds CSS classes to the root element.

Also exports: `useComboboxFilter`.

## Types

- `FieldSize`: `"large" | "regular" | "small" | "compact"`
- `OptionSide`: `"top" | "bottom" | "left" | "right"`
- `OptionAlign`: `"start" | "center" | "end"`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./combobox";

<Combobox
  items={[
    "Atlanta",
    "Austin",
    "Boston",
    "Chicago",
    "Dallas",
    "Denver",
    "Miami",
    "Minneapolis",
    "New York",
    "Philadelphia",
    "Phoenix",
    "Portland",
    "San Diego",
    "San Francisco",
    "Seattle",
    "Toronto",
  ]}
  defaultValue="Dallas"
>
  <ComboboxInput aria-label="City" style={{ width: 260 }} />
  <ComboboxContent>
    {(city: string) => (
      <ComboboxItem key={city} value={city}>
        {city}
      </ComboboxItem>
    )}
  </ComboboxContent>
</Combobox>;
```
