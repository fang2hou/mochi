# sub-agent

Delegated subagent showing its assigned task, steps, and final report.

Not for: the agent’s own steps (`agent-steps`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz sub-agent
```

Files: `sub-agent.tsx`, `sub-agent.css`. Comes with: `activity-row`, `agent-icons`, `agent-steps`, `part`, `run-state`, `ui-text`.

## Components

- `SubAgent`: `name: string`, `text: string`, `state: RunState`, `steps?: readonly AgentStep[]`, `result?: ReactNode`, `resultLabel?: string`, `since?: number`, `durationMs?: number`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`; plus the props of `<div>`
  - `name`: What it is called by its task: 経費の確認担当.
  - `text`: What it was asked to do, in one sentence.
  - `result`: What it reported back.
  - `open`: Open while it works and closed to one line once it is done, unless the user or this says otherwise.

## Types

- `RunState`: `Exclude<AgentStepState, "waiting">`
- `AgentStep`: `{ id: string; state: AgentStepState; text: string; detail?: ReactNode; durationMs?: number }`

## Sample

```tsx
import { SubAgent } from "./sub-agent";

<SubAgent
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
