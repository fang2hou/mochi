# icon

Renders any Lucide icon at five sizes with matched stroke widths. Use `lucide-react` outlines by default; use `lucide-extended-react` filled icons for active states (`pressedIcon` on `toggle`) and duotone icons for large, subtle spots like an `empty-state` (20 px and up, best in light mode).

Not for: icons on tinted tiles (except the type icon in `preview-card`), or agent, reasoning, and voice icons (`agent-icons`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/icon
```

Files: `icon.tsx`, `icon.css`. npm: `lucide-react@^1.91.0`.

## Components

- `Icon`: `icon: LucideIcon`, `size?: IconSize`, `opticalScale?: number`, `className?: string`, `style?: CSSProperties`
- `PauseGlyph`: `size?: IconSize`, `className?: string`, `style?: CSSProperties`
- `StopGlyph`: `size?: IconSize`, `className?: string`, `style?: CSSProperties`

## Types

- `IconSize`: `12 | 14 | 16 | 20 | 24`

## Sample

```tsx
import { Search } from "lucide-react";
import { Icon } from "./icon";

<Icon icon={Search} />;
```
