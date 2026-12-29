# tool-call

Single tool invocation from input to output or error (`ToolCall`); use `ToolCallDetail` inside `agent-steps`.

Not for: multiple steps (`agent-steps`) or a command (`terminal`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz tool-call
```

Files: `tool-call.tsx`, `tool-call.css`. Comes with: `activity-row`, `metadata`, `part`, `run-state`, `shimmer-text`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ToolCallDetail`: `waitingLabel?: string`, `input?: readonly (readonly [name: string, value: ReactNode])[]`, `output?: ReactNode`, `error?: ReactNode`, `inputLabel?: string`, `outputLabel?: string`, `errorLabel?: string`
  - `input`: What it was given: facts, or anything else such as a `CodeBlock`.
  - `error`: Why it failed, in the place of the output.
- `ToolCall`: `state: RunState`, `text: string`, `icon?: LucideIcon`, `since?: number`, `durationMs?: number`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`, `input?: readonly (readonly [name: string, value: ReactNode])[]`, `output?: ReactNode`, `error?: ReactNode`, `inputLabel?: string`, `outputLabel?: string`, `errorLabel?: string`; plus the props of `<div>`
  - `text`: One sentence: what it looks up or changes.
  - `open`: Open while it works and closed to one line once it is done, unless the user or this says otherwise.
  - `input`: What it was given: facts, or anything else such as a `CodeBlock`.
  - `error`: Why it failed, in the place of the output.

## Types

- `RunState`: `Exclude<AgentStepState, "waiting">`

## Sample

```tsx
import { BookUser } from "lucide-react";
import { ToolCall } from "./tool-call";

<ToolCall
  icon={BookUser}
  state="done"
  text="Looked up contact in customer records"
  durationMs={1400}
  input={[
    ["Company", "Harbor Works"],
    ["Department", "Purchasing"],
  ]}
  output="Your purchasing contact is Helen Marsh. She’s easiest to reach by phone after 10:00 AM."
  style={{ width: 560 }}
/>;
```
