# terminal

Command executed by an agent with streaming output (`Terminal`); use `TerminalOutput` inside `agent-steps`.

Not for: a copyable command snippet (`code-block`).

```sh
npx @fang2hou/mochi@latest add terminal
```

Files: `terminal.tsx`, `terminal.css`. Comes with: `activity-row`, `code-block`, `part`, `rest-unseen`, `run-state`, `scroll-area`, `ui-text`, `use-follow-end`. npm: `lucide-react@^1.91.0`.

## Components

- `TerminalOutput`
  - `command: string`: The command that was run, which can be copied.
  - `output?: string`: What it prints, as plain text. What is added at the end is kept in view.
  - `state?: RunState`: How far it is: `running`, `done` or `failed`.
  - `exitCode?: number`: The number the command ended with. Any but 0 is shown.
  - `maxRows?: number`: The greatest height in lines. Longer output scrolls inside.
- `Terminal`: plus the props of `<div>`
  - `state: RunState`: How far it is: `running`, `done` or `failed`.
  - `text?: string`: What the command is for, in one sentence.
  - `since?: number`: When it began, in milliseconds since 1970; the clock runs from here until `durationMs` is known.
  - `durationMs?: number`: How long it took, in milliseconds; the clock stops once it is there.
  - `open?: boolean`: Opens and closes it from outside. By itself it is open while it works and closes to one line once it is done.
  - `defaultOpen?: boolean`: Lets it start open; from then on it opens and closes by itself.
  - `onOpenChange?: (open: boolean) => void`: Called with the new state when it opens or closes.
  - `command: string`: The command that was run, which can be copied.
  - `output?: string`: What it prints, as plain text. What is added at the end is kept in view.
  - `state?: RunState`: How far it is: `running`, `done` or `failed`.
  - `exitCode?: number`: The number the command ended with. Any but 0 is shown.
  - `maxRows?: number`: The greatest height in lines. Longer output scrolls inside.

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
