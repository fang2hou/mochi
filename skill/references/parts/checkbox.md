# checkbox

Opt-in agreement or multi-select list items submitted with a form.

Not for: settings that apply immediately (`switch`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz checkbox
```

Files: `checkbox.tsx`, `checkbox.css`. Comes with: `part`, `press`, `success-glow`, `use-form-value`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Checkbox`: `label?: string`, `className?: string`; plus the props of Base UI `Checkbox.Root`
  - `label`: Its name where no visible text stands beside it in a `FormControlLabel` or a `Field`.
- `CheckboxGroup`: `required?: boolean`, `className?: string`; plus the props of Base UI `CheckboxGroup`
  - `required`: One of them at least has to be chosen.

## Sample

```tsx
import { Checkbox } from "./checkbox";

<Checkbox label="Select" />;
```
