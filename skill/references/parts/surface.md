# surface

Background container with themed corners for custom layouts.

Not for: ordinary content (`card`).

```sh
npx @fang2hou/mochi@latest add surface
```

Files: `surface.tsx`, `surface.css`. Comes with: `part`.

## Components

- `Surface`: plus the props of `<div>` and `render`
  - `tone?: SurfaceTone`: The ground: `surface` for a card, `subtle` and `sunken` for what lies deeper, `ai` for an agent, the others for states.
  - `radius?: SurfaceRadius`: The roundness of its corners, by what it is: a `control`, a `section`, a `card`, a `dialog` or a `sheet`.
  - `outlined?: boolean`: Draws a line around it, for a ground like the one it lies on.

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
