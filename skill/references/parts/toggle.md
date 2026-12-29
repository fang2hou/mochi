# toggle

Button that stays pressed, like a filter or a pin. Use `ToggleGroup` to combine several with single or multiple selection.

Not for: a setting in a form (`switch`), or choosing exactly one of a few options (`segmented-control`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz toggle
```

Files: `toggle.tsx`, `toggle.css`. Comes with: `control-count`, `part`, `press`, `toggle-icon`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Toggle`: `label?: string`, `tone?: ToggleTone`, `size?: ToggleSize`, `leading?: ReactNode`, `pressedIcon?: ReactNode`, `count?: number`, `className?: string`; plus the props of Base UI `Toggle`
  - `label`: A square button with an icon needs its name here.
  - `pressedIcon`: The filled form of the icon in `leading`, or of the only one, for as long as it is on.
- `ToggleGroup`: `label: string`, `joined?: boolean`, `className?: string`; plus the props of Base UI `ToggleGroup`
  - `joined`: On one shared ground, as in the toolbar of an editor; otherwise the toggles stand apart and wrap.

## Types

- `ToggleTone`: `"outline" | "quiet" | "plain"`
- `ToggleSize`: `"regular" | "small" | "compact" | "tiny"`

## Sample

```tsx
import { Toggle } from "./toggle";

<Toggle>Unread only</Toggle>;
```
