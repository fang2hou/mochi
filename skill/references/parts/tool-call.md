# tool-call

Single tool invocation from input to output or error (`ToolCall`); use `ToolCallDetail` inside `agent-steps`.

Not for: multiple steps (`agent-steps`) or a command (`terminal`).

```sh
npx @fang2hou/mochi@latest add tool-call
```

Files: `tool-call.tsx`, `tool-call.css`. Comes with: `activity-row`, `metadata`, `part`, `run-state`, `shimmer-text`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ToolCallDetail`
  - `waitingLabel?: string`: Your own words for the line while there is no output yet.
  - `input?: readonly (readonly [name: string, value: ReactNode])[]`: What it was given: pairs of name and value, or anything else such as a `CodeBlock`.
  - `output?: ReactNode`: What came out, as text or any part.
  - `error?: ReactNode`: Why it failed, in place of the output.
  - `inputLabel?: string`: Your own words for the heading over the input.
  - `outputLabel?: string`: Your own words for the heading over the output.
  - `errorLabel?: string`: Your own words for the heading over the error.
- `ToolCall`: plus the props of `<div>`
  - `state: RunState`: How far it is: `running`, `done` or `failed`.
  - `text: string`: What it looks up or changes, in one sentence.
  - `icon?: LucideIcon`: The icon of the tool.
  - `since?: number`: When it began, in milliseconds since 1970; the clock runs from here until `durationMs` is known.
  - `durationMs?: number`: How long it took, in milliseconds; the clock stops once it is there.
  - `open?: boolean`: Opens and closes it from outside. By itself it is open while it works and closes to one line once it is done.
  - `defaultOpen?: boolean`: Lets it start open; from then on it opens and closes by itself.
  - `onOpenChange?: (open: boolean) => void`: Called with the new state when it opens or closes.
  - `input?: readonly (readonly [name: string, value: ReactNode])[]`: What it was given: pairs of name and value, or anything else such as a `CodeBlock`.
  - `output?: ReactNode`: What came out, as text or any part.
  - `error?: ReactNode`: Why it failed, in place of the output.
  - `inputLabel?: string`: Your own words for the heading over the input.
  - `outputLabel?: string`: Your own words for the heading over the output.
  - `errorLabel?: string`: Your own words for the heading over the error.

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
