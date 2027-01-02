# icon

Renders any Lucide icon at five sizes with matched stroke widths. Use `lucide-react` outlines by default; use `lucide-extended-react` filled icons for active states (`pressedIcon` on `toggle`) and duotone icons for large, subtle spots like an `empty-state` (20 px and up, best in light mode).

Not for: icons on tinted tiles (except the type icon in `preview-card`), or agent, reasoning, and voice icons (`agent-icons`).

```sh
npx @fang2hou/mochi@latest add icon
```

Files: `icon.tsx`, `icon.css`. Comes with: `icon-tint`. npm: `lucide-react@^1.91.0`.

## Components

- `Icon`
  - `icon: LucideIcon`: The icon, from `lucide-react`.
  - `size?: IconSize`: The size in pixels. The thickness of its lines follows it.
  - `opticalScale?: number`: Draws the icon larger or smaller in the same box, for one that looks unlike its neighbours. 1 leaves it as it is.
  - `sign?: boolean`: Puts it on a quiet ground as high as two lines, like an `Avatar` in the same list.
  - `color?: IconColor`: The colour of a maker or a product, a list for a gradient, or `"theme"`. It shows once the thing is chosen, adjusted so that it can be seen.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
- `PauseGlyph`
  - `size?: IconSize`: The size in pixels.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
- `StopGlyph`
  - `size?: IconSize`: The size in pixels.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.

## Types

- `IconSize`: `12 | 14 | 16 | 20 | 24`
- `IconColor`: `Hex | readonly [Hex, Hex, ...Hex[]] | "theme"`

## Sample

```tsx
import { Search } from "lucide-react";
import { Icon } from "./icon";

<Icon icon={Search} />;
```
