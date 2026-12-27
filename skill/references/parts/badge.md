# badge

Single-word filled status indicator.

Not for: attributes, tags, or people (`chip`), or actions (`button`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/badge
```

Files: `badge.tsx`, `badge.css`. Comes with: `part`.

## Components

- `Badge`: `tone?: BadgeTone`, `size?: "regular" | "row"`, `leading?: ReactNode`; plus the props of `<span>` and `render`

## Types

- `BadgeTone`: `"neutral" | "accent" | "warning" | "danger" | "danger-strong" | "success" | "ai"`

## Sample

```tsx
import { Badge } from "./badge";

<Badge tone="success">Done</Badge>;
```
