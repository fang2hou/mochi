# plan

Live checklist of an agent’s planned tasks and progress while working, or a general task list.

Not for: past actions logged in the chat (`agent-steps`).

```sh
npx @fang2hou/mochi@latest add plan
```

Files: `plan.tsx`, `plan.css`. Comes with: `agent-steps`, `collapsible`, `icon`, `part`, `press`, `progress`, `run-state`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Plan`: plus the props of `<section>`
  - `title?: string`: The heading over the steps, in place of the built-in one.
  - `steps: readonly AgentStep[]`: The steps in the order it will take them, as for `AgentSteps`.
  - `open?: boolean`: Opens and closes it from outside. Change it in `onOpenChange`.
  - `defaultOpen?: boolean`: Lets it start open; from then on it opens and closes by itself.
  - `onOpenChange?: (open: boolean) => void`: Called with the new state when it opens or closes.

## Types

- `AgentStep`: `{ id: string; state: AgentStepState; text: string; detail?: ReactNode; durationMs?: number }`

## Sample

```tsx
import { Plan } from "./plan";

<Plan
  style={{ width: 560 }}
  steps={[
    {
      id: "check",
      state: "waiting",
      text: "Confirm team assignments for all three new hires",
    },
    {
      id: "order",
      state: "waiting",
      text: "Request laptops and badges from workplace ops",
    },
    {
      id: "account",
      state: "waiting",
      text: "Set up accounts in internal tools",
    },
  ]}
/>;
```
