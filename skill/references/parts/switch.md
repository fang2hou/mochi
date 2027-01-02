# switch

An on-off setting that applies immediately.

Not for: choices submitted with a form (`checkbox`).

```sh
npx @fang2hou/mochi@latest add switch
```

Files: `switch.tsx`, `switch.css`. Comes with: `part`, `press`, `use-form-value`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Switch](https://base-ui.com/react/components/switch).

## Components

- `Switch`: `label?: string`, `size?: "regular" | "small"`, `className?: string`; plus the props of Base UI [`Switch.Root`](https://base-ui.com/react/components/switch#root)
  - `label`: Its name where no visible text stands beside it in a `FormControlLabel` or a `Field`.
  - `checked?: boolean`, from Base UI: Whether the switch is currently active.
  - `defaultChecked?: boolean`, from Base UI: Whether the switch is initially active.
  - `onCheckedChange?: (checked: boolean, eventDetails: Switch.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the switch is activated or deactivated.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.

## Sample

```tsx
import { Switch } from "./switch";

<Switch label="Notifications" size="regular" defaultChecked />;
```
