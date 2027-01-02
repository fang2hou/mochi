# terminal

Command executed by an agent with streaming output (`Terminal`); use `TerminalOutput` inside `agent-steps`.

Not for: a copyable command snippet (`code-block`).

```sh
npx @fang2hou/mochi@latest add terminal
```

Files: `terminal.tsx`, `terminal.css`. Comes with: `activity-row`, `code-block`, `part`, `rest-unseen`, `run-state`, `scroll-area`, `ui-text`, `use-follow-end`. npm: `lucide-react@^1.91.0`.

## Components

- `TerminalOutput`
  - `form?: "card" | "plain"`: `card` has its own frame and grows with its lines, `plain` fills the panel it stands in.
  - `command: string`: The executed shell command, with built-in copy support.
  - `output?: string`: Plain-text command output, automatically scrolled to follow appended lines.
  - `state?: RunState`: The execution status: `running`, `done`, or `failed`.
  - `exitCode?: number`: The process exit code; non-zero values are displayed.
  - `maxRows?: number`: The maximum visible height, in lines, before the output scrolls internally.
- `Terminal`: plus the props of `<div>`
  - `state: RunState`: The execution status: `running`, `done`, or `failed`.
  - `text?: string`: A one-sentence description of what the command does.
  - `since?: number`: The start timestamp in Unix milliseconds; the live timer counts up from this time until `durationMs` is set.
  - `durationMs?: number`: The elapsed duration in milliseconds, which stops the live timer once set.
  - `open?: boolean`: The controlled open state. By default, stays open while running and collapses to a summary row when finished.
  - `defaultOpen?: boolean`: Opens it initially when uncontrolled.
  - `onOpenChange?: (open: boolean) => void`: Called with the next open state when it opens or closes.
  - `command: string`: The executed shell command, with built-in copy support.
  - `output?: string`: Plain-text command output, automatically scrolled to follow appended lines.
  - `state?: RunState`: The execution status: `running`, `done`, or `failed`.
  - `exitCode?: number`: The process exit code; non-zero values are displayed.
  - `maxRows?: number`: The maximum visible height, in lines, before the output scrolls internally.

## Types

- `RunState`: `Exclude<AgentStepState, "waiting">`

## Sample

```tsx
import { Terminal } from "./terminal";

<Terminal
  command="ledger verify --period 2026-12"
  output={`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ`}
  state="failed"
  text="Receipt totals don’t match the imported amounts"
  durationMs={1800}
  exitCode={1}
  style={{ width: 560 }}
/>;
```
