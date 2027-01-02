# field

A label, description, and error message for one control; `Fieldset` for a group. `align="center"` is for a field that stands alone, such as a one-time code; fields of a form stay at the start.

Not for: controls with inline labels (`checkbox`, `radio-group`, `switch`).

```sh
npx @fang2hou/mochi@latest add field
```

Files: `field.tsx`, `field.css`. Comes with: `icon`, `part`, `state-sign`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Field`: plus the props of Base UI [`Field.Root`](https://base-ui.com/react/components/field#root)
  - `align?: "start" | "center"`: Where the label, a code and the message stand: `center` for a field alone under a centred title, such as a one-time code.
  - `className?: string`: Adds classes to its outermost element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `FieldLabel`: plus the props of Base UI [`Field.Label`](https://base-ui.com/react/components/field#label)
  - `note?: ReactNode`: Stands after the label, such as “optional”, a badge or a count.
  - `className?: string`: Adds classes to its outermost element.
- `FieldDescription`: plus the props of Base UI [`Field.Description`](https://base-ui.com/react/components/field#description)
  - `className?: string`: Adds classes to its outermost element.
- `FieldError`: plus the props of Base UI [`Field.Error`](https://base-ui.com/react/components/field#error)
  - `className?: string`: Adds classes to its outermost element.
- `FieldMessage`
  - `children?: ReactNode`: What to know before typing. The error takes its place.
  - `error?: string`: An error found outside the field, such as by a server. Without it the field's own validation speaks.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
- `Fieldset`: plus the props of Base UI [`Fieldset.Root`](https://base-ui.com/react/components/fieldset#root)
  - `className?: string`: Adds classes to its outermost element.
- `FieldsetLegend`: plus the props of Base UI [`Fieldset.Legend`](https://base-ui.com/react/components/fieldset#legend)
  - `className?: string`: Adds classes to its outermost element.

## Sample

```tsx
import { Field, FieldLabel, FieldMessage } from "./field";
import { Input } from "./input";

<Field style={{ width: 280 }}>
  <FieldLabel>Workspace name</FieldLabel>
  <Input defaultValue="Sales" />
  <FieldMessage>Visible to all workspace members</FieldMessage>
</Field>;
```
