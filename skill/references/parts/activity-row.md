# activity-row

Shared row primitive for agent activity (icon, label, time, and expandable details) used by `agent-steps`, `reasoning`, `tool-call`, `terminal`, and `sub-agent`.

```sh
npx @fang2hou/mochi@latest add activity-row
```

Files: `activity-row.tsx`, `activity-row.css`. Comes with: `announcement`, `collapsible`, `content-transition`, `feedback`, `icon`, `letter-transition`, `part`, `press`, `run-state`, `spinner`, `text-morph`, `time-format`, `ui-text`, `use-now`. npm: `lucide-react@^1.91.0`.

## Components

- `ActivityIcon`
  - `state: AgentStepState`: The current step status: `waiting`, `running`, `done`, or `failed`.
  - `icon?: LucideIcon`: Replaces the status checkmark with a custom icon. Use it for rows where the action type matters more than the outcome.
- `ActivityRow`: plus the props of `<div>`
  - `text: string`: A single sentence describing what the step is doing or did.
  - `lead?: string`: The actor performing the action, shown before the text.
  - `variants?: readonly string[]`: Alternate phrasings of the sentence. Reserves the width of the widest one so the trailing timestamp does not shift.
  - `strong?: boolean`: Renders the sentence with heavier weight. Use it for a heading row above related steps.
  - `since?: number`: The start timestamp in Unix milliseconds; the live timer counts up from this time until `durationMs` is set.
  - `durationMs?: number`: The elapsed duration in milliseconds, which stops the live timer once set.
  - `detail?: ReactNode`: Expandable content shown below the row, such as input and output. By default, the row is not interactive.
  - `open?: boolean`: The controlled open state. Update it in `onOpenChange`.
  - `onOpenChange?: (open: boolean) => void`: Called with the next open state when it opens or closes.
  - `onPlace?: (() => void) | undefined`: Called when the row is clicked to go to the place it is about, such as a line of code. Only works without `detail`.
  - `lit?: boolean | undefined`: Highlights the row, such as while the place it is about is shown.
  - `state: AgentStepState`: The current step status: `waiting`, `running`, `done`, or `failed`.
  - `icon?: LucideIcon`: Replaces the status checkmark with a custom icon. Use it for rows where the action type matters more than the outcome.

Also exports: `useActivityOpen( state: RunState, { open, defaultOpen, onOpenChange }: ActivityOpenProps, whileRunning = true, ): readonly [open: boolean, setOpen: (open: boolean) => void]`, `useActivityAnnouncement( state: AgentStepState, said: string | undefined, ): ReactNode`.

## Types

- `AgentStepState`: `"waiting" | "running" | "done" | "failed"`
