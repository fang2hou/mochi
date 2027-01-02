# number-field

A number with steps and a unit.

Not for: numeric strings like ZIP codes (`input`), or approximate values (`slider`).

```sh
npx @fang2hou/mochi@latest add number-field
```

Files: `number-field.tsx`, `number-field.css`. Comes with: `field-box`, `icon`, `part`, `press`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Number Field](https://base-ui.com/react/components/number-field).

## Components

- `NumberField`: plus the props of Base UI [`NumberField.Root`](https://base-ui.com/react/components/number-field#root)
  - `label?: string`: The accessible name of the input when no `FieldLabel` is present.
  - `size?: FieldSize`: Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and tables.
  - `leading?: ReactNode`: Content placed before the number, such as an icon or currency symbol.
  - `unit?: ReactNode`: Trailing unit indicator, such as `%`, a currency code, or a compact unit selector.
  - `steppers?: boolean`: Shows decrement and increment buttons that adjust the value by `step`.
  - `placeholder?: string`: Placeholder text shown while the input is empty.
  - `decreaseLabel?: string`: Overrides the default label of the decrement button.
  - `increaseLabel?: string`: Overrides the default label of the increment button.
  - `ref?: Ref<HTMLInputElement>`: Ref to the underlying number input; `className` and other wrapper props go to the outer frame.
  - `className?: string`: Adds CSS classes to the root element.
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
