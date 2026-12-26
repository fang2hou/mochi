# agent-steps

What an agent does and did, step by step; one line once it is finished.

Not for: steps the user goes through, a share that can be measured (`progress`).

```sh
npx shadcn@latest add fang2hou/mochi/agent-steps
```

Files: `agent-steps.tsx`, `agent-steps.css`. Comes with: `activity-row`, `part`, `run-state`, `time-format`, `ui-text`.

## Components

- `AgentStepList`: `steps: readonly AgentStep[]`; plus the props of `<ol>`
- `AgentSteps`: `steps: readonly AgentStep[]`, `since?: number`, `durationMs?: number`, `runningLabel?: string`, `doneLabel?: string`, `failedLabel?: string`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`; plus the props of `<div>`
  - `since`: When the work began; the clock runs from here until `durationMs` is known.
  - `open`: Open while it works and closed to one line once it is done, unless the user or this says otherwise.

## Types

- `AgentStep`: `{ id: string; state: AgentStepState; text: string; detail?: ReactNode; durationMs?: number }`
- `AgentStepState`: `"waiting" | "running" | "done" | "failed"`

## Sample

```tsx
import { AgentStepList } from "./agent-steps";

<AgentStepList
  style={{ width: 560 }}
  steps={[
    {
      id: "export",
      state: "done",
      text: "Took the November invoices out",
      durationMs: 6200,
    },
    {
      id: "compare",
      state: "running",
      text: "Comparing each one with the payments we received",
    },
    {
      id: "draft",
      state: "waiting",
      text: "Draft an email asking for payment",
    },
  ]}
/>;
```
