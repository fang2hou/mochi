# reasoning

Agent reasoning block: expanded while streaming, one line when done.

Not for: the reply itself (`message`) or agent steps (`agent-steps`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz reasoning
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
    "Let’s find a room that fits eight people next Tuesday or Wednesday afternoon.\n\nLooking at Tuesday: the large conference room is booked for sales training until 3:00 PM. The other room is open, but it only seats six.\n\nWednesday looks better: the large room is free from 1:00 PM to 5:00 PM. Checking calendars, James is out with a client until 2:00 PM.\n\nStarting at 2:30 PM on Wednesday gives him 30 minutes to get back and works for everyone else.\n\nI’ll suggest Wednesday at 2:30 PM and offer Thursday morning as a backup."
  }
</Reasoning>;
```
