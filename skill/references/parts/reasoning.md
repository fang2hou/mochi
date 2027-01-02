# reasoning

Agent reasoning block: expanded while streaming, one line when done.

Not for: the reply itself (`message`) or agent steps (`agent-steps`).

```sh
npx @fang2hou/mochi@latest add reasoning
```

Files: `reasoning.tsx`, `reasoning.css`. Comes with: `activity-row`, `agent-icons`, `part`, `scroll-area`, `ui-text`, `use-follow-end`.

## Components

- `Reasoning`: plus the props of `<div>`
  - `thinking?: boolean`: Says that it still thinks: open while the words come, one line afterwards.
  - `since?: number`: When it began, in milliseconds since 1970; the clock runs from here until `durationMs` is known.
  - `durationMs?: number`: How long it took, in milliseconds; the clock stops once it is there.
  - `thinkingLabel?: string`: Your own words for the line while it thinks.
  - `doneLabel?: string`: Your own words for the line once it has thought.
  - `children?: ReactNode`: Its thoughts, as text or as what your renderer makes of them. Until there are any, the line stands alone.
  - `open?: boolean`: Opens and closes it from outside. By itself it is open while it works and closes to one line once it is done.
  - `defaultOpen?: boolean`: Lets it start open; from then on it opens and closes by itself.
  - `onOpenChange?: (open: boolean) => void`: Called with the new state when it opens or closes.

## Sample

```tsx
import { Reasoning } from "./reasoning";

<Reasoning durationMs={11_800} style={{ width: 560 }}>
  {
    "Let’s find a room that fits eight people next Tuesday or Wednesday afternoon.\n\nLooking at Tuesday: the large conference room is booked for sales training until 3:00 PM. The other room is open, but it only seats six.\n\nWednesday looks better: the large room is free from 1:00 PM to 5:00 PM. Checking calendars, James is out with a client until 2:00 PM.\n\nStarting at 2:30 PM on Wednesday gives him 30 minutes to get back and works for everyone else.\n\nI’ll suggest Wednesday at 2:30 PM and offer Thursday morning as a backup."
  }
</Reasoning>;
```
