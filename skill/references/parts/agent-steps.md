# agent-steps

Step-by-step log of agent actions; collapses to one line when done.

Not for: a user stepper or measurable completion (`progress`).

```sh
npx @fang2hou/mochi@latest add agent-steps
```

Files: `agent-steps.tsx`, `agent-steps.css`. Comes with: `activity-row`, `part`, `run-state`, `time-format`, `ui-text`.

## Components

- `AgentStepList`: plus the props of `<ol>`
  - `steps: readonly AgentStep[]`: The steps in their order, each with its `id`, its state and what it does.
- `AgentSteps`: plus the props of `<div>`
  - `steps: readonly AgentStep[]`: The steps in their order, each with its `id`, its state and what it does.
  - `since?: number`: When it began, in milliseconds since 1970; the clock runs from here until `durationMs` is known.
  - `durationMs?: number`: How long it took, in milliseconds; the clock stops once it is there.
  - `runningLabel?: string`: The line over the steps while it works, in place of the built-in count of steps.
  - `doneLabel?: string`: The line over the steps once all are done, in place of the built-in count of steps.
  - `failedLabel?: string`: The line over the steps when one has failed.
  - `open?: boolean`: Opens and closes it from outside. By itself it is open while it works and closes to one line once it is done.
  - `defaultOpen?: boolean`: Lets it start open; from then on it opens and closes by itself.
  - `onOpenChange?: (open: boolean) => void`: Called with the new state when it opens or closes.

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
