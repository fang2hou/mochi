# marker

Inline non-message divider in a chat thread for states, events, dates, or section breaks. `Checkpoint` is a shorthand for a point in the thread to return to.

Not for: agent steps (`agent-steps`), an actionable error (`notice`), or a layout divider (`separator`).

```sh
npx @fang2hou/mochi@latest add marker
```

Files: `marker.tsx`, `marker.css`. Comes with: `icon`, `marker-return`, `metadata`, `part`, `shimmer-text`, `state-sign`. npm: `lucide-react@^1.91.0`.

## Components

- `Marker`: plus the props of `<div>` and `render`
  - `line?: boolean`: Centers the label between horizontal divider lines. Use it for dates or section breaks.
  - `tone?: StateTone`: Shows a filled status indicator before the label, such as `success` for completed steps.
  - `icon?: LucideIcon`: Leading icon for non-status markers, such as a file reference.
  - `leading?: ReactNode`: Custom leading element replacing the status indicator or icon, such as a `Spinner`.
  - `working?: boolean`: Animates a shimmer across the text and announces the active status to screen readers.
  - `action?: ReactNode`: A compact trailing action button, such as a retry action.
- `Checkpoint`: plus the props of `<div>`
  - `name: string`: A brief summary of what was completed up to this checkpoint.
  - `at?: ReactNode`: Timestamp display for the checkpoint, such as a `DateLabel`.
  - `onReturn?: () => void`: Called to rewind the conversation to this checkpoint; apply it immediately and offer undo in a `toast`.
  - `returnLabel?: string`: Overrides the default label of the return button.

## Types

- `StateTone`: `"neutral" | "info" | "success" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { FileText } from "lucide-react";
import { Marker } from "./marker";

<Marker icon={FileText}>Read 3 files</Marker>;
```
