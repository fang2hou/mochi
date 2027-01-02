# field

A label, description, and error message for one control; `Fieldset` for a group. `align="center"` is for a field that stands alone, such as a one-time code; fields of a form stay at the start.

Not for: controls with inline labels (`checkbox`, `radio-group`, `switch`).

```sh
npx @fang2hou/mochi@latest add field
```

Files: `field.tsx`, `field.css`. Comes with: `icon`, `part`, `state-sign`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Field`: plus the props of Base UI [`Field.Root`](https://base-ui.com/react/components/field#root)
  - `align?: "start" | "center"`: Aligns the label, a code input, and the message. Use `center` for a single field below a centered title, such as a one-time code.
  - `className?: string`: Adds CSS classes to the root element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `FieldLabel`: plus the props of Base UI [`Field.Label`](https://base-ui.com/react/components/field#label)
  - `note?: ReactNode`: Secondary content placed after the label, such as “optional”, a badge, or a count.
  - `className?: string`: Adds CSS classes to the root element.
- `FieldDescription`: plus the props of Base UI [`Field.Description`](https://base-ui.com/react/components/field#description)
  - `className?: string`: Adds CSS classes to the root element.
- `FieldError`: plus the props of Base UI [`Field.Error`](https://base-ui.com/react/components/field#error)
  - `className?: string`: Adds CSS classes to the root element.
- `FieldMessage`
  - `children?: ReactNode`: Helper text shown before typing, replaced by any validation error.
  - `error?: string`: An external error message, such as from a server. Defaults to the field's built-in validation message.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
- `Fieldset`: plus the props of Base UI [`Fieldset.Root`](https://base-ui.com/react/components/fieldset#root)
  - `className?: string`: Adds CSS classes to the root element.
- `FieldsetLegend`: plus the props of Base UI [`Fieldset.Legend`](https://base-ui.com/react/components/fieldset#legend)
  - `className?: string`: Adds CSS classes to the root element.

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
