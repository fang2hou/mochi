# toggle-group

Grouped toggles with single or multiple selection.

Not for: choosing one option from a small set (`segmented-control`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz toggle-group
```

Files: `toggle-group.tsx`, `toggle-group.css`. Comes with: `part`. npm: `@base-ui/react@^1.10.0`.

## Components

- `ToggleGroup`: `label: string`, `joined?: boolean`, `className?: string`; plus the props of Base UI `ToggleGroup`
  - `joined`: On one shared ground, as in the toolbar of an editor; otherwise the toggles stand apart and wrap.

## Sample

```tsx
import { Toggle } from "./toggle";
import { ToggleGroup } from "./toggle-group";

<ToggleGroup label="Type" defaultValue={["customer"]}>
  <Toggle value="customer">Customers</Toggle>
  <Toggle value="product">Products</Toggle>
  <Toggle value="person">People</Toggle>
</ToggleGroup>;
```
