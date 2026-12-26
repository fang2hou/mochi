# plan

What an agent intends to do and how far it is, visible while the work goes on; also a queue or a list of tasks.

Not for: what it did, told in the conversation (`agent-steps`).

```sh
npx shadcn@latest add fang2hou/mochi/plan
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
      text: "Check which teams the three of them join",
    },
    {
      id: "order",
      state: "waiting",
      text: "Order laptops and door passes from the office team",
    },
    {
      id: "account",
      state: "waiting",
      text: "Set up their accounts for our systems",
    },
  ]}
/>;
```
