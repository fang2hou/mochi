# tool-call

Single tool invocation from input to output or error (`ToolCall`); use `ToolCallDetail` inside `agent-steps`.

Not for: multiple steps (`agent-steps`) or a command (`terminal`).

```sh
npx @fang2hou/mochi@latest add tool-call
```

Files: `tool-call.tsx`, `tool-call.css`. Comes with: `activity-row`, `metadata`, `part`, `run-state`, `shimmer-text`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ToolCallDetail`
  - `waitingLabel?: string`: Overrides the default text for the placeholder line while awaiting output.
  - `input?: readonly (readonly [name: string, value: ReactNode])[]`: Arguments passed to the tool, as name-value pairs or a custom node such as a `CodeBlock`.
  - `output?: ReactNode`: The returned result, rendered as text or custom elements.
  - `error?: ReactNode`: An error explanation displayed in place of the output.
  - `inputLabel?: string`: Overrides the default text for the input heading.
  - `outputLabel?: string`: Overrides the default text for the output heading.
  - `errorLabel?: string`: Overrides the default text for the error heading.
- `ToolCall`: plus the props of `<div>`
  - `state: RunState`: The execution status: `running`, `done`, or `failed`.
  - `text: string`: A one-sentence summary of what the tool reads or modifies.
  - `icon?: LucideIcon`: The icon representing the tool.
  - `since?: number`: The start timestamp in Unix milliseconds; the live timer counts up from this time until `durationMs` is set.
  - `durationMs?: number`: The elapsed duration in milliseconds, which stops the live timer once set.
  - `open?: boolean`: The controlled open state. By default, stays open while running and collapses to a summary row when finished.
  - `defaultOpen?: boolean`: Opens it initially when uncontrolled.
  - `onOpenChange?: (open: boolean) => void`: Called with the next open state when it opens or closes.
  - `input?: readonly (readonly [name: string, value: ReactNode])[]`: Arguments passed to the tool, as name-value pairs or a custom node such as a `CodeBlock`.
  - `output?: ReactNode`: The returned result, rendered as text or custom elements.
  - `error?: ReactNode`: An error explanation displayed in place of the output.
  - `inputLabel?: string`: Overrides the default text for the input heading.
  - `outputLabel?: string`: Overrides the default text for the output heading.
  - `errorLabel?: string`: Overrides the default text for the error heading.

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
