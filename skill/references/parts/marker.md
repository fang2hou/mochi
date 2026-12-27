# marker

Inline non-message divider in a chat thread for states, events, dates, or section breaks.

Not for: agent steps (`agent-steps`), an actionable error (`error-banner`), or a layout divider (`separator`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/marker
```

Files: `marker.tsx`, `marker.css`. Comes with: `icon`, `part`, `shimmer-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Marker`: `line?: boolean`, `icon?: LucideIcon`, `leading?: ReactNode`, `working?: boolean`, `action?: ReactNode`; plus the props of `<div>` and `render`
  - `line`: Between two lines, for a date or where something new begins.
  - `leading`: Instead of the icon, such as a `Spinner`.
  - `working`: Something goes on: light passes over the words, and a screen reader says them.
  - `action`: One small button, such as try again.

## Sample

```tsx
import { FileText } from "lucide-react";
import { Marker } from "./marker";

<Marker icon={FileText}>Read 3 files</Marker>;
```
