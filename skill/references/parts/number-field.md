# number-field

A number with steps and a unit.

Not for: numeric strings like ZIP codes (`input`), or approximate values (`slider`).

```sh
npx @fang2hou/mochi@latest add number-field
```

Files: `number-field.tsx`, `number-field.css`. Comes with: `field-box`, `icon`, `part`, `press`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Number Field](https://base-ui.com/react/components/number-field).

## Components

- `NumberField`: plus the props of Base UI [`NumberField.Root`](https://base-ui.com/react/components/number-field#root)
  - `label?: string`: The name of the field, where no `FieldLabel` gives one.
  - `size?: FieldSize`: `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables.
  - `leading?: ReactNode`: Before the number, such as an icon or a currency sign.
  - `unit?: ReactNode`: Behind the number, such as `%`, a currency or a small field for the unit.
  - `steppers?: boolean`: Shows the two buttons that make the number smaller and larger by `step`.
  - `placeholder?: string`: What stands there while the field is empty.
  - `decreaseLabel?: string`: Your own words for the button that makes the number smaller.
  - `increaseLabel?: string`: Your own words for the button that makes the number larger.
  - `ref?: Ref<HTMLInputElement>`: Leads to the field with the number; `className` and the rest go to its frame.
  - `className?: string`: Adds classes to its outermost element.
  - `value?: number | null`, from Base UI: The raw numeric value of the field.
  - `defaultValue?: number`, from Base UI: The uncontrolled value of the field when it's initially rendered.
  - `onValueChange?: (value: number | null, eventDetails: NumberField.Root.ChangeEventDetails) => void`, from Base UI: Callback fired when the number value changes.
  - `min?: number`, from Base UI: The minimum value of the input element.
  - `max?: number`, from Base UI: The maximum value of the input element.
  - `step?: number | "any"`, from Base UI: Amount to increment and decrement with the buttons and arrow keys, or to scrub with pointer movement in the scrub area.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.

## Types

- `FieldSize`: `"large" | "regular" | "small" | "compact"`

## Sample

```tsx
import { NumberField } from "./number-field";

<NumberField label="People" defaultValue={1} style={{ width: 184 }} />;
```
