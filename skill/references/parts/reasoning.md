# reasoning

Agent reasoning block: expanded while streaming, one line when done.

Not for: the reply itself (`message`) or agent steps (`agent-steps`).

```sh
npx @fang2hou/mochi@latest add reasoning
```

Files: `reasoning.tsx`, `reasoning.css`. Comes with: `activity-row`, `agent-icons`, `part`, `scroll-area`, `ui-text`, `use-follow-end`.

## Components

- `Reasoning`: plus the props of `<div>`
  - `thinking?: boolean`: Indicates active reasoning: expanded while streaming thoughts, then collapsed to a single line.
  - `since?: number`: The start timestamp in Unix milliseconds; the live timer counts up from this time until `durationMs` is set.
  - `durationMs?: number`: The elapsed duration in milliseconds, which stops the live timer once set.
  - `thinkingLabel?: string`: Overrides the default text for the status line while thinking.
  - `doneLabel?: string`: Overrides the default text for the status line once thinking finishes.
  - `children?: ReactNode`: The reasoning content, as plain text or rendered elements. Shows only the status line until content arrives.
  - `open?: boolean`: The controlled open state. By default, stays open while running and collapses to a summary row when finished.
  - `defaultOpen?: boolean`: Opens it initially when uncontrolled.
  - `onOpenChange?: (open: boolean) => void`: Called with the next open state when it opens or closes.

## Sample

```tsx
import { Reasoning } from "./reasoning";

<Reasoning durationMs={11_800} style={{ width: 560 }}>
  {
    "Let’s find a room that fits eight people next Tuesday or Wednesday afternoon.\n\nLooking at Tuesday: the large conference room is booked for sales training until 3:00 PM. The other room is open, but it only seats six.\n\nWednesday looks better: the large room is free from 1:00 PM to 5:00 PM. Checking calendars, James is out with a client until 2:00 PM.\n\nStarting at 2:30 PM on Wednesday gives him 30 minutes to get back and works for everyone else.\n\nI’ll suggest Wednesday at 2:30 PM and offer Thursday morning as a backup."
  }
</Reasoning>;
```
