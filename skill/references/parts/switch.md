# switch

An on-off setting that applies immediately.

Not for: choices submitted with a form (`checkbox`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz switch
```

Files: `switch.tsx`, `switch.css`. Comes with: `part`, `press`, `use-form-value`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Switch`: `label?: string`, `size?: "regular" | "small"`, `className?: string`; plus the props of Base UI `Switch.Root`
  - `label`: Its name where no visible text stands beside it in a `FormControlLabel` or a `Field`.

## Sample

```tsx
import { Switch } from "./switch";

<Switch label="Notifications" size="regular" defaultChecked />;
```
