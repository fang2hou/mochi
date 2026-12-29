# plan

Live checklist of an agent’s planned tasks and progress while working, or a general task list.

Not for: past actions logged in the chat (`agent-steps`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz plan
```

Files: `plan.tsx`, `plan.css`. Comes with: `agent-steps`, `collapsible`, `icon`, `part`, `press`, `progress`, `run-state`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Plan`: `title?: string`, `steps: readonly AgentStep[]`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`; plus the props of `<section>`
  - `steps`: In the order it will take them; the same steps as in `AgentSteps`.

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
