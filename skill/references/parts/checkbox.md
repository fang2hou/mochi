# checkbox

Something agreed to or picked out of a list, taking effect with the form.

Not for: a setting that takes effect at once (`switch`).

```sh
npx shadcn@latest add fang2hou/mochi/checkbox
```

Files: `checkbox.tsx`, `checkbox.css`. Comes with: `part`, `press`, `success-glow`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Checkbox`: `label?: string`, `className?: string`; plus the props of Base UI `Checkbox.Root`
  - `label`: Its name where no visible text stands beside it in a `FormControlLabel` or a `Field`.
- `CheckboxGroup`: `className?: string`; plus the props of Base UI `CheckboxGroup`

## Sample

```tsx
import { Checkbox } from "./checkbox";

<Checkbox label="Select" />;
```
