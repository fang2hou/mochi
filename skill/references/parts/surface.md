# surface

Background container with themed corners for custom layouts.

Not for: ordinary content (`card`).

```sh
npx @fang2hou/mochi@latest add surface
```

Files: `surface.tsx`, `surface.css`. Comes with: `part`.

## Components

- `Surface`: plus the props of `<div>` and `render`
  - `tone?: SurfaceTone`: The background color: `surface` for standard cards, `subtle` or `sunken` for recessed areas, `ai` for agent content, and status tones for alerts.
  - `radius?: SurfaceRadius`: Corner radius matched to the surface role: `control`, `section`, `card`, `dialog`, or `sheet`.
  - `outlined?: boolean`: Draws a border around the container. Use it when matching the surrounding background color.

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
