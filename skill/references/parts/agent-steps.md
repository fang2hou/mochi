# agent-steps

Step-by-step log of agent actions; collapses to one line when done.

Not for: a user stepper or measurable completion (`progress`).

```sh
npx @fang2hou/mochi@latest add agent-steps
```

Files: `agent-steps.tsx`, `agent-steps.css`. Comes with: `activity-row`, `part`, `run-state`, `time-format`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `AgentStepList`: plus the props of `<ol>`
  - `steps: readonly AgentStep[]`: The ordered list of steps, each with an `id`, status, and description.
- `AgentSteps`: plus the props of `<div>`
  - `steps: readonly AgentStep[]`: The ordered list of steps, each with an `id`, status, and description.
  - `since?: number`: The start timestamp in Unix milliseconds; the live timer counts up from this time until `durationMs` is set.
  - `durationMs?: number`: The elapsed duration in milliseconds, which stops the live timer once set.
  - `runningLabel?: string`: Header text shown above the steps while running, replacing the default step count.
  - `doneLabel?: string`: Header text shown above the steps once all complete, replacing the default step count.
  - `failedLabel?: string`: Header text shown above the steps when a step fails.
  - `open?: boolean`: The controlled open state. By default, stays open while running and collapses to a summary row when finished.
  - `defaultOpen?: boolean`: Opens it initially when uncontrolled.
  - `onOpenChange?: (open: boolean) => void`: Called with the next open state when it opens or closes.

## Types

- `AgentStep`: `{ id: string; state: AgentStepState; text: string; detail?: ReactNode; durationMs?: number; icon?: LucideIcon; onPlace?: () => void; lit?: boolean }`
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
