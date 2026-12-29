# field

A label, description, and error message for one control; `Fieldset` for a group.

Not for: controls with inline labels (`checkbox`, `radio-group`, `switch`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz field
```

Files: `field.tsx`, `field.css`. Comes with: `icon`, `part`, `state-sign`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Field`: `className?: string`; plus the props of Base UI `Field.Root`
- `FieldLabel`: `note?: ReactNode`, `className?: string`; plus the props of Base UI `Field.Label`
  - `note`: Stands after the label: 任意, a badge, a count.
- `FieldDescription`: `className?: string`; plus the props of Base UI `Field.Description`
- `FieldError`: `className?: string`; plus the props of Base UI `Field.Error`
- `FieldMessage`: `children?: ReactNode`, `error?: string`, `className?: string`, `style?: CSSProperties`
  - `children`: What to know before typing. The error takes its place.
  - `error`: An error found outside the field; without it the field's own validation speaks.
- `Fieldset`: `className?: string`; plus the props of Base UI `Fieldset.Root`
- `FieldsetLegend`: `className?: string`; plus the props of Base UI `Fieldset.Legend`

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
