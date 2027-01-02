# combobox

Filtering many options by typing; multi-select renders chips. With `create` it also takes what is typed and in no list, such as the email address of a guest: the function returns the new value, or undefined where the text cannot be one. With `multiple`, a comma ends an entry and several can be pasted at once.

Not for: fewer than about 10 options (`select`).

```sh
npx @fang2hou/mochi@latest add combobox
```

Files: `combobox.tsx`, `combobox.css`. Comes with: `chip`, `chip-remove`, `field-box`, `icon`, `option-list`, `part`, `portal-host`, `press`, `typed-entries`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Combobox](https://base-ui.com/react/components/combobox).

## Components

- `Combobox`: plus the props of Base UI [`Combobox.Root`](https://base-ui.com/react/components/combobox#root)
  - `create?: (typed: string) => Value | undefined`: Makes a choice of a text that stands in no list, or returns `undefined` where it cannot be one. With `multiple` a comma ends an entry.
  - `value?: readonly Value[] | Value | null`, from Base UI: The selected value of the combobox.
  - `defaultValue?: readonly Value[] | Value | null`, from Base UI: The uncontrolled selected value of the combobox when it's initially rendered.
  - `onValueChange?: (value: Value[] | Value | null, eventDetails: Combobox.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the selected value of the combobox changes.
  - `multiple?: boolean`, from Base UI: Whether multiple items can be selected.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxValue`
- `ComboboxCollection`
- `ComboboxInput`: plus the props of Base UI [`Combobox.Input`](https://base-ui.com/react/components/combobox#input)
  - `size?: FieldSize`: `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables.
  - `leading?: ReactNode`: Before the text, such as an icon.
  - `clearable?: boolean`: Shows a button that empties the field once something is chosen.
  - `clearLabel?: string`: Your own words for the button that empties the field.
  - `openLabel?: string`: Your own words for the button that opens the list.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: React.CSSProperties`: Inline styles for its outermost element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxChips`: plus the props of Base UI [`Combobox.Input`](https://base-ui.com/react/components/combobox#input)
  - `children: (values: readonly Value[]) => ReactNode`: Gets the chosen values and draws one `ComboboxChip` for each.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: React.CSSProperties`: Inline styles for its outermost element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxChip`: plus the props of Base UI [`Combobox.Chip`](https://base-ui.com/react/components/combobox#chip)
  - `removeLabel?: string`: Your own words for the button that removes the chip.
  - `className?: string`: Adds classes to its outermost element.
- `ComboboxTrigger`: plus the props of Base UI [`Combobox.Trigger`](https://base-ui.com/react/components/combobox#trigger)
  - `size?: FieldSize`: `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables.
  - `leading?: ReactNode`: Before the text, such as an icon.
  - `className?: string`: Adds classes to its outermost element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxContent`: plus the props of Base UI [`Combobox.Popup`](https://base-ui.com/react/components/combobox#popup)
  - `children: React.ReactNode | (item: any, index: number) => React.ReactNode`: The options, or a function that draws the `ComboboxItem` of each one.
  - `side?: OptionSide`: The side it opens on. Where it has no room there, it takes the other one.
  - `align?: OptionAlign`: The edge of the trigger it lines up with, or its middle.
  - `sideOffset?: number`: The distance to the trigger, in pixels.
  - `search?: string`: Puts a search field over the options, with this text as its placeholder.
  - `empty?: ReactNode`: What is said when nothing matches. With an empty text no list opens then, for choices that are only typed.
  - `footer?: ReactNode`: Stays below the options while they scroll, such as a button that creates what was not found.
  - `container?: PortalContainer`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.
  - `className?: string`: Adds classes to its outermost element.
- `ComboboxItem`: plus the props of Base UI [`Combobox.Item`](https://base-ui.com/react/components/combobox#item)
  - `className?: string`: Adds classes to its outermost element.
  - `icon?: LucideIcon`: The icon before the label.
  - `iconColor?: IconColor`: The colour of a maker or a product, which the icon has while the option is chosen.
  - `tag?: ReactNode`: A badge or a short text after the label.
  - `description?: ReactNode`: A second line under the label.
  - `value?: any`, from Base UI: A unique value that identifies this item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ComboboxGroup`: plus the props of Base UI [`Combobox.Group`](https://base-ui.com/react/components/combobox#group)
  - `className?: string`: Adds classes to its outermost element.
- `ComboboxGroupLabel`: plus the props of Base UI [`Combobox.GroupLabel`](https://base-ui.com/react/components/combobox#grouplabel)
  - `className?: string`: Adds classes to its outermost element.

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
