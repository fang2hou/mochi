# marker

Inline non-message divider in a chat thread for states, events, dates, or section breaks. `Checkpoint` is a shorthand for a point in the thread to return to.

Not for: agent steps (`agent-steps`), an actionable error (`notice`), or a layout divider (`separator`).

```sh
npx @fang2hou/mochi@latest add marker
```

Files: `marker.tsx`, `marker.css`. Comes with: `icon`, `marker-return`, `metadata`, `part`, `shimmer-text`, `state-sign`. npm: `lucide-react@^1.91.0`.

## Components

- `Marker`: plus the props of `<div>` and `render`
  - `line?: boolean`: Puts the words between two lines, for a date or where something new begins.
  - `tone?: StateTone`: Puts the filled sign of a state before the words, such as `success` for what is done.
  - `icon?: LucideIcon`: An icon before the words for what is no state, such as a file.
  - `leading?: ReactNode`: In place of a sign or an icon, such as a `Spinner`.
  - `working?: boolean`: Says that something goes on: light passes over the words, and a screen reader says them.
  - `action?: ReactNode`: One small button after the words, such as try again.
- `Checkpoint`: plus the props of `<div>`
  - `name: string`: What was done up to here, in a few words.
  - `at?: ReactNode`: When that was, such as a `DateLabel`.
  - `onReturn?: () => void`: Called to take the conversation back to this point. Do it at once and offer the undo in a `toast`.
  - `returnLabel?: string`: Your own words for the button that returns there.

## Types

- `StateTone`: `"neutral" | "info" | "success" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { FileText } from "lucide-react";
import { Marker } from "./marker";

<Marker icon={FileText}>Read 3 files</Marker>;
```
