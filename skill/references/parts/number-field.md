# number-field

A number with steps and a unit.

Not for: numeric strings like ZIP codes (`input`), or approximate values (`slider`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz number-field
```

Files: `number-field.tsx`, `number-field.css`. Comes with: `field-box`, `icon`, `part`, `press`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `NumberField`: `label?: string`, `size?: FieldSize`, `leading?: ReactNode`, `unit?: ReactNode`, `steppers?: boolean`, `placeholder?: string`, `decreaseLabel?: string`, `increaseLabel?: string`, `ref?: Ref<HTMLInputElement>`, `className?: string`; plus the props of Base UI `NumberField.Root`
  - `label`: Its name where no `FieldLabel` gives one.
  - `unit`: Written behind the number: 分, 円, %, or a small field for the unit.
  - `ref`: The number itself; `className` and the rest go to the frame.

## Types

- `FieldSize`: `"large" | "regular" | "small" | "compact"`

## Sample

```tsx
import { NumberField } from "./number-field";

<NumberField label="People" defaultValue={1} style={{ width: 184 }} />;
```
