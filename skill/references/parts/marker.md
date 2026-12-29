# marker

Inline non-message divider in a chat thread for states, events, dates, or section breaks. `Checkpoint` is a shorthand for a point in the thread to return to.

Not for: agent steps (`agent-steps`), an actionable error (`notice`), or a layout divider (`separator`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz marker
```

Files: `marker.tsx`, `marker.css`. Comes with: `icon`, `marker-return`, `metadata`, `part`, `shimmer-text`, `state-sign`. npm: `lucide-react@^1.91.0`.

## Components

- `Marker`: `line?: boolean`, `tone?: StateTone`, `icon?: LucideIcon`, `leading?: ReactNode`, `working?: boolean`, `action?: ReactNode`; plus the props of `<div>` and `render`
  - `line`: Between two lines, for a date or where something new begins.
  - `tone`: The filled sign of a state, such as `success` for what is done.
  - `icon`: For what is no state, such as a file.
  - `leading`: Instead of a sign or an icon, such as a `Spinner`.
  - `working`: Something goes on: light passes over the words, and a screen reader says them.
  - `action`: One small button, such as try again.
- `Checkpoint`: `name: string`, `at?: ReactNode`, `onReturn?: () => void`, `returnLabel?: string`; plus the props of `<div>`
  - `name`: What was done up to here, in a few words.
  - `onReturn`: Takes the conversation back to this point. Do it at once and offer the undo in a `toast`.

## Types

- `StateTone`: `"neutral" | "info" | "success" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { FileText } from "lucide-react";
import { Marker } from "./marker";

<Marker icon={FileText}>Read 3 files</Marker>;
```
