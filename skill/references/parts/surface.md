# surface

Background container with themed corners for custom layouts.

Not for: ordinary content (`card`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz surface
```

Files: `surface.tsx`, `surface.css`. Comes with: `part`.

## Components

- `Surface`: `tone?: SurfaceTone`, `radius?: SurfaceRadius`, `outlined?: boolean`; plus the props of `<div>` and `render`

## Types

- `SurfaceTone`: `"surface" | "subtle" | "sunken" | "accent" | "ai" | "success" | "warning" | "danger"`
- `SurfaceRadius`: `"control" | "section" | "card" | "dialog" | "sheet"`

## Sample

```tsx
import { Surface } from "./surface";

<Surface outlined style={{ padding: "var(--space-12)", width: 360 }}>
  Team mochi pounding
</Surface>;
```
