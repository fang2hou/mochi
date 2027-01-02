# field

A label, description, and error message for one control; `Fieldset` for a group.

Not for: controls with inline labels (`checkbox`, `radio-group`, `switch`).

```sh
npx @fang2hou/mochi@latest add field
```

Files: `field.tsx`, `field.css`. Comes with: `icon`, `part`, `state-sign`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Field`: `className?: string`; plus the props of Base UI [`Field.Root`](https://base-ui.com/react/components/field#root)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `FieldLabel`: `note?: ReactNode`, `className?: string`; plus the props of Base UI [`Field.Label`](https://base-ui.com/react/components/field#label)
  - `note`: Stands after the label: 任意, a badge, a count.
- `FieldDescription`: `className?: string`; plus the props of Base UI [`Field.Description`](https://base-ui.com/react/components/field#description)
- `FieldError`: `className?: string`; plus the props of Base UI [`Field.Error`](https://base-ui.com/react/components/field#error)
- `FieldMessage`: `children?: ReactNode`, `error?: string`, `className?: string`, `style?: CSSProperties`
  - `children`: What to know before typing. The error takes its place.
  - `error`: An error found outside the field; without it the field's own validation speaks.
- `Fieldset`: `className?: string`; plus the props of Base UI [`Fieldset.Root`](https://base-ui.com/react/components/fieldset#root)
- `FieldsetLegend`: `className?: string`; plus the props of Base UI [`Fieldset.Legend`](https://base-ui.com/react/components/fieldset#legend)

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
