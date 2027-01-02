# combobox

Filtering many options by typing; multi-select renders chips. With `create` it also takes what is typed and in no list, such as the email address of a guest: the function returns the new value, or undefined where the text cannot be one. With `multiple`, a comma ends an entry and several can be pasted at once.

Not for: fewer than about 10 options (`select`).

```sh
npx @fang2hou/mochi@latest add combobox
```

Files: `combobox.tsx`, `combobox.css`. Comes with: `chip`, `chip-remove`, `field-box`, `icon`, `option-list`, `part`, `portal-host`, `press`, `typed-entries`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Combobox](https://base-ui.com/react/components/combobox).

## Components

- `Combobox`: `create?: (typed: string) => Value | undefined`; plus the props of Base UI [`Combobox.Root`](https://base-ui.com/react/components/combobox#root)
  - `create`: Makes a choice of what was typed and stands in no list, or undefined where it cannot be one. Give it only with a plain list of `items`. With `multiple` a comma ends an entry, and several can be pasted at once.
  - `value?: readonly Value[] | Value | null`, from Base UI: The selected value of the combobox.
  - `defaultValue?: readonly Value[] | Value | null`, from Base UI: The uncontrolled selected value of the combobox when it's initially rendered.
  - `onValueChange?: (value: Value[] | Value | null, eventDetails: Combobox.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the selected value of the combobox changes.
  - `multiple?: boolean`, from Base UI: Whether multiple items can be selected.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxValue`
- `ComboboxCollection`
- `ComboboxInput`: `size?: FieldSize`, `leading?: ReactNode`, `clearable?: boolean`, `clearLabel?: string`, `openLabel?: string`, `className?: string`, `style?: React.CSSProperties`; plus the props of Base UI [`Combobox.Input`](https://base-ui.com/react/components/combobox#input)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxChips`: `children: (values: readonly Value[]) => ReactNode`, `className?: string`, `style?: React.CSSProperties`; plus the props of Base UI [`Combobox.Input`](https://base-ui.com/react/components/combobox#input)
  - `children`: Draws one `ComboboxChip` for each chosen value.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxChip`: `removeLabel?: string`, `className?: string`; plus the props of Base UI [`Combobox.Chip`](https://base-ui.com/react/components/combobox#chip)
- `ComboboxTrigger`: `size?: FieldSize`, `leading?: ReactNode`, `className?: string`; plus the props of Base UI [`Combobox.Trigger`](https://base-ui.com/react/components/combobox#trigger)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxContent`: `children: ComponentProps<typeof Combobox.List>["children"]`, `side?: OptionSide`, `align?: OptionAlign`, `sideOffset?: number`, `search?: string`, `empty?: ReactNode`, `footer?: ReactNode`, `container?: PortalContainer`, `className?: string`; plus the props of Base UI [`Combobox.Popup`](https://base-ui.com/react/components/combobox#popup)
  - `search`: Puts a search field with this placeholder over the options.
  - `empty`: Said when nothing matches. With an empty text no list opens then, for a field whose choices are only typed.
  - `footer`: Stays under the options, for a button that creates what was not found.
- `ComboboxItem`: `className?: string`, `icon?: LucideIcon`, `iconColor?: IconColor`, `tag?: ReactNode`, `description?: ReactNode`; plus the props of Base UI [`Combobox.Item`](https://base-ui.com/react/components/combobox#item)
  - `iconColor`: The colour of a maker or a product, which its icon has while the option is chosen.
  - `tag`: A badge or a short text after the label.
  - `description`: A second line under the label.
  - `value?: any`, from Base UI: A unique value that identifies this item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxGroup`: `className?: string`; plus the props of Base UI [`Combobox.Group`](https://base-ui.com/react/components/combobox#group)
- `ComboboxGroupLabel`: `className?: string`; plus the props of Base UI [`Combobox.GroupLabel`](https://base-ui.com/react/components/combobox#grouplabel)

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
