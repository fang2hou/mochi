# number-field

A number with steps and a unit.

Not for: numeric strings like ZIP codes (`input`), or approximate values (`slider`).

```sh
npx @fang2hou/mochi@latest add number-field
```

Files: `number-field.tsx`, `number-field.css`. Comes with: `field-box`, `icon`, `part`, `press`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Number Field](https://base-ui.com/react/components/number-field).

## Components

- `NumberField`: `label?: string`, `size?: FieldSize`, `leading?: ReactNode`, `unit?: ReactNode`, `steppers?: boolean`, `placeholder?: string`, `decreaseLabel?: string`, `increaseLabel?: string`, `ref?: Ref<HTMLInputElement>`, `className?: string`; plus the props of Base UI [`NumberField.Root`](https://base-ui.com/react/components/number-field#root)
  - `label`: Its name where no `FieldLabel` gives one.
  - `unit`: Written behind the number: 分, 円, %, or a small field for the unit.
  - `ref`: The number itself; `className` and the rest go to the frame.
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
