# agent-steps

Step-by-step log of agent actions; collapses to one line when done.

Not for: a user stepper or measurable completion (`progress`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz agent-steps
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
      text: "Exported November invoices",
      durationMs: 6200,
    },
    {
      id: "compare",
      state: "running",
      text: "Comparing each invoice with received payments",
    },
    { id: "draft", state: "waiting", text: "Draft a payment reminder email" },
  ]}
/>;
```
