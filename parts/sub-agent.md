# sub-agent

Delegated subagent showing its assigned task, steps, and final report.

Not for: the agent’s own steps (`agent-steps`).

```sh
npx @fang2hou/mochi@latest add sub-agent
```

Files: `sub-agent.tsx`, `sub-agent.css`. Comes with: `activity-row`, `agent-icons`, `agent-steps`, `part`, `run-state`, `ui-text`.

## Components

- `Subagent`: plus the props of `<div>`
  - `name: string`: The task-based name of the subagent, such as “Expense check”.
  - `text: string`: A one-sentence summary of the subagent's assigned task.
  - `state: RunState`: The execution status: `running`, `done`, or `failed`.
  - `steps?: readonly AgentStep[]`: Step-by-step actions performed by the subagent, revealed when the row is expanded.
  - `result?: ReactNode`: The final output returned by the subagent, revealed when the row is expanded.
  - `resultLabel?: string`: Overrides the default text for the result heading.
  - `since?: number`: The start timestamp in Unix milliseconds; the live timer counts up from this time until `durationMs` is set.
  - `durationMs?: number`: The elapsed duration in milliseconds, which stops the live timer once set.
  - `open?: boolean`: The controlled open state. By default, stays open while running and collapses to a summary row when finished.
  - `defaultOpen?: boolean`: Opens it initially when uncontrolled.
  - `onOpenChange?: (open: boolean) => void`: Called with the next open state when it opens or closes.

## Types

- `RunState`: `Exclude<AgentStepState, "waiting">`
- `AgentStep`: `{ id: string; state: AgentStepState; text: string; detail?: ReactNode; durationMs?: number; icon?: LucideIcon; onPlace?: () => void; lit?: boolean }`

## Sample

```tsx
import { Subagent } from "./sub-agent";

<Subagent
  name="Venue"
  text="Find a room for 40 people close to the station"
  state="done"
  durationMs={8700}
  steps={[
    {
      id: "collect",
      state: "done",
      text: "Collected 12 venues within ten minutes of the station",
      durationMs: 3400,
    },
    {
      id: "check",
      state: "done",
      text: "Four of them are free on March 14",
      durationMs: 5300,
    },
  ]}
  result="Four venues fit. The cheapest is Room 1 at the community center, at $95 for half a day."
  style={{ width: 560 }}
/>;
```
