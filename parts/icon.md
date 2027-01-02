# icon

Renders any Lucide icon at five sizes with matched stroke widths. Use `lucide-react` outlines by default; use `lucide-extended-react` filled icons for active states (`pressedIcon` on `toggle`) and duotone icons for large, subtle spots like an `empty-state` (20 px and up, best in light mode).

Not for: icons on tinted tiles (except the type icon in `preview-card`), or agent, reasoning, and voice icons (`agent-icons`).

```sh
npx @fang2hou/mochi@latest add icon
```

Files: `icon.tsx`, `icon.css`. Comes with: `icon-tint`. npm: `lucide-react@^1.91.0`.

## Components

- `Icon`
  - `icon: LucideIcon`: The `lucide-react` icon component to render.
  - `size?: IconSize`: The icon size in pixels, with stroke width scaled to match.
  - `opticalScale?: number`: Scales the glyph inside its fixed bounding box to visually balance uneven icons. Defaults to 1.
  - `sign?: boolean`: Places the icon inside a subtle two-line-tall tile matching an `Avatar` in the same list.
  - `color?: IconColor`: A brand color, gradient stop array, or `"theme"`, shown with contrast adjustment when selected.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
- `PauseGlyph`
  - `size?: IconSize`: The size, in pixels.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
- `StopGlyph`
  - `size?: IconSize`: The size, in pixels.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.

## Types

- `IconSize`: `12 | 14 | 16 | 20 | 24`
- `IconColor`: `Hex | readonly [Hex, Hex, ...Hex[]] | "theme"`

## Sample

```tsx
import { Search } from "lucide-react";
import { Icon } from "./icon";

<Icon icon={Search} />;
```
