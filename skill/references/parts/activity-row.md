# activity-row

Shared row primitive for agent activity (icon, label, time, and expandable details) used by `agent-steps`, `reasoning`, `tool-call`, `terminal`, and `sub-agent`.

```sh
npx @fang2hou/mochi@latest add activity-row
```

Files: `activity-row.tsx`, `activity-row.css`. Comes with: `announcement`, `collapsible`, `content-transition`, `feedback`, `icon`, `letter-transition`, `part`, `press`, `run-state`, `spinner`, `text-morph`, `time-format`, `ui-text`, `use-now`. npm: `lucide-react@^1.91.0`.

## Components

- `ActivityIcon`
  - `state: AgentStepState`: Where the step is: `waiting`, `running`, `done` or `failed`.
  - `icon?: LucideIcon`: In place of the check, for a line whose kind matters more than how it ended.
- `ActivityRow`: plus the props of `<div>`
  - `text: string`: What it does or did, in one sentence.
  - `lead?: string`: Who does it, before the sentence.
  - `variants?: readonly string[]`: The other forms the sentence takes. The widest keeps the room, so that the time after it does not move.
  - `strong?: boolean`: Writes the sentence stronger, for a line that leads those below it.
  - `since?: number`: When it began, in milliseconds since 1970; the clock runs from here until `durationMs` is known.
  - `durationMs?: number`: How long it took, in milliseconds; the clock stops once it is there.
  - `detail?: ReactNode`: What opens below the line, such as the input and the output. Without it the line is no button.
  - `open?: boolean`: Opens and closes it from outside. Change it in `onOpenChange`.
  - `onOpenChange?: (open: boolean) => void`: Called with the new state when it opens or closes.
  - `state: AgentStepState`: Where the step is: `waiting`, `running`, `done` or `failed`.
  - `icon?: LucideIcon`: In place of the check, for a line whose kind matters more than how it ended.

Also exports: `useActivityOpen( state: RunState, { open, defaultOpen, onOpenChange }: ActivityOpenProps, whileRunning = true, ): readonly [open: boolean, setOpen: (open: boolean) => void]`, `useActivityAnnouncement( state: AgentStepState, said: string | undefined, ): ReactNode`.

## Types

- `AgentStepState`: `"waiting" | "running" | "done" | "failed"`
