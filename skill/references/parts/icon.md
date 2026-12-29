# icon

Renders any Lucide icon at five sizes with matched stroke widths. Use `lucide-react` outlines by default; use `lucide-extended-react` filled icons for active states (`pressedIcon` on `toggle`) and duotone icons for large, subtle spots like an `empty-state` (20 px and up, best in light mode).

Not for: icons on tinted tiles (except the type icon in `preview-card`), or agent, reasoning, and voice icons (`agent-icons`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz icon
```

Files: `icon.tsx`, `icon.css`. Comes with: `icon-tint`. npm: `lucide-react@^1.91.0`.

## Components

- `Icon`: `icon: LucideIcon`, `size?: IconSize`, `opticalScale?: number`, `sign?: boolean`, `color?: IconColor`, `className?: string`, `style?: CSSProperties`
  - `sign`: Beside two lines or more: it stands on a quiet ground as high as they are, like an `Avatar` in the same list.
  - `color`: The colour of a maker or a product, as they give it, a list for a gradient from top to bottom, or `"theme"` for what has none. It shows on the ground of what is chosen, no further from what was given than it takes to be seen there.
- `PauseGlyph`: `size?: IconSize`, `className?: string`, `style?: CSSProperties`
- `StopGlyph`: `size?: IconSize`, `className?: string`, `style?: CSSProperties`

## Types

- `IconSize`: `12 | 14 | 16 | 20 | 24`
- `IconColor`: `Hex | readonly [Hex, Hex, ...Hex[]] | "theme"`

## Sample

```tsx
import { Search } from "lucide-react";
import { Icon } from "./icon";

<Icon icon={Search} />;
```
