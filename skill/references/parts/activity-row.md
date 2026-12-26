# activity-row

The one shape of everything an agent does: icon, sentence, time and what lies behind it. `agent-steps`, `reasoning`, `tool-call`, `terminal` and `sub-agent` are built on it.

```sh
npx shadcn@latest add fang2hou/mochi/activity-row
```

Files: `activity-row.tsx`, `activity-row.css`. Comes with: `announcement`, `collapsible`, `content-transition`, `feedback`, `icon`, `letter-transition`, `part`, `press`, `run-state`, `spinner`, `stable-width-text`, `text-morph`, `time-format`, `ui-text`, `use-now`. npm: `lucide-react@^1.91.0`.

## Components

- `ActivityIcon`: `state: AgentStepState`, `icon?: LucideIcon`
  - `icon`: Stands in the place of the check, for a line whose kind matters more than its end.
- `ActivityRow`: `text: string`, `lead?: string`, `variants?: readonly string[]`, `strong?: boolean`, `since?: number`, `durationMs?: number`, `detail?: ReactNode`, `open?: boolean`, `onOpenChange?: (open: boolean) => void`, `state: AgentStepState`, `icon?: LucideIcon`; plus the props of `<div>`
  - `text`: One sentence: what it does, or did.
  - `lead`: Before the sentence: who does it.
  - `variants`: The other forms the sentence takes, so the time after it does not move.
  - `strong`: Leads the lines under it.
  - `since`: When it began; the clock runs from here until `durationMs` is known.
  - `detail`: Opens under the line.
  - `icon`: Stands in the place of the check, for a line whose kind matters more than its end.

Also exports: `useActivityOpen( state: RunState, { open, defaultOpen, onOpenChange }: ActivityOpenProps, whileRunning = true, ): readonly [open: boolean, setOpen: (open: boolean) => void]`, `useActivityAnnouncement( state: AgentStepState, said: string | undefined, ): ReactNode`.

## Types

- `AgentStepState`: `"waiting" | "running" | "done" | "failed"`
