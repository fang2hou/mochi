# sub-agent

Delegated subagent showing its assigned task, steps, and final report.

Not for: the agent’s own steps (`agent-steps`).

```sh
npx @fang2hou/mochi@latest add sub-agent
```

Files: `sub-agent.tsx`, `sub-agent.css`. Comes with: `activity-row`, `agent-icons`, `agent-steps`, `part`, `run-state`, `ui-text`.

## Components

- `Subagent`: plus the props of `<div>`
  - `name: string`: The name of the agent by its task, such as “Expense check”.
  - `text: string`: What it was asked to do, in one sentence.
  - `state: RunState`: How far it is: `running`, `done` or `failed`.
  - `steps?: readonly AgentStep[]`: What it does, step by step, shown when the line is opened.
  - `result?: ReactNode`: What it reported back, shown when the line is opened.
  - `resultLabel?: string`: Your own words for the heading over the result.
  - `since?: number`: When it began, in milliseconds since 1970; the clock runs from here until `durationMs` is known.
  - `durationMs?: number`: How long it took, in milliseconds; the clock stops once it is there.
  - `open?: boolean`: Opens and closes it from outside. By itself it is open while it works and closes to one line once it is done.
  - `defaultOpen?: boolean`: Lets it start open; from then on it opens and closes by itself.
  - `onOpenChange?: (open: boolean) => void`: Called with the new state when it opens or closes.

## Types

- `RunState`: `Exclude<AgentStepState, "waiting">`
- `AgentStep`: `{ id: string; state: AgentStepState; text: string; detail?: ReactNode; durationMs?: number }`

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
