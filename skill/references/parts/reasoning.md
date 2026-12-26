# reasoning

Agent reasoning block: expanded while streaming, one line when done.

Not for: the reply itself (`message`) or agent steps (`agent-steps`).

```sh
npx shadcn@latest add fang2hou/mochi/reasoning
```

Files: `reasoning.tsx`, `reasoning.css`. Comes with: `activity-row`, `agent-icons`, `part`, `scroll-area`, `ui-text`, `use-follow-end`.

## Components

- `Reasoning`: `thinking?: boolean`, `since?: number`, `durationMs?: number`, `thinkingLabel?: string`, `doneLabel?: string`, `children?: ReactNode`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`; plus the props of `<div>`
  - `thinking`: It still thinks: open while the words come, one line afterwards.
  - `children`: Its thoughts, as text or as what your renderer makes of them. Until there are any, the line stands alone.
  - `open`: Open while it works and closed to one line once it is done, unless the user or this says otherwise.

## Sample

```tsx
import { Reasoning } from "./reasoning";

<Reasoning durationMs={11_800} style={{ width: 560 }}>
  {
    "They need a room for eight people on Tuesday or Wednesday afternoon next week.\n\nOn Tuesday, the large room is booked for sales training until 3:00 PM. The second room is open, but it only seats six.\n\nOn Wednesday, the large room is open from 1:00 PM to 5:00 PM. James is out with a client until 2:00 PM, though.\n\nStarting at 2:30 PM on Wednesday works for everyone and leaves 30 minutes for travel back.\n\nI’ll offer Thursday morning as a backup."
  }
</Reasoning>;
```
