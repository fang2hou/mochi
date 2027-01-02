# approval

Inline permission prompt before an agent acts; the chosen decision replaces the buttons. Includes an input for alternative instructions unless `hideReply` is set.

Not for: confirming a user-triggered action (`alert-dialog`).

```sh
npx @fang2hou/mochi@latest add approval
```

Files: `approval.tsx`, `approval.css`. Comes with: `announcement`, `button`, `composer-keys`, `content-transition`, `feedback`, `icon`, `metadata`, `part`, `textarea`, `together`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Approval`: plus the props of `<section>`
  - `request: string`: A single sentence describing the action the agent wants to take.
  - `facts?: readonly (readonly [name: string, value: ReactNode])[]`: Key-value pairs providing essential context for the decision, such as recipient, count, or time.
  - `children?: ReactNode`: Additional detail below the facts, such as a `CodeCommand` or email draft.
  - `decision?: Decision`: The controlled decision state. By default, the component manages the decision internally.
  - `onDecide?: (decision: Decision, words?: string) => void`: Called with the user's decision and any accompanying `words` so both can be forwarded to the agent.
  - `reply?: string`: The user's accompanying note when `decision` is controlled.
  - `hideReply?: boolean`: Hides the free-text reply input. Use it for simple binary prompts such as consent requests.
  - `allowAlways?: boolean`: Adds an option to permanently allow similar actions without prompting again.
  - `decidedBy?: readonly ReactNode[]`: Attribution details showing who decided and when, displayed beside the outcome.
  - `allowLabel?: string`: Overrides the default label of the allow-once button.
  - `alwaysLabel?: string`: Overrides the default label of the always-allow button.
  - `refuseLabel?: string`: Overrides the default label of the refuse button.
  - `insteadLabel?: string`: The label for the text input where the user specifies alternative instructions.
  - `insteadPlaceholder?: string`: Placeholder text for the alternative instructions input. Defaults to `insteadLabel`.
  - `allowedText?: string`: Overrides the default text for the status line after allowing once.
  - `alwaysText?: string`: Overrides the default text for the status line after always allowing.
  - `refusedText?: string`: Overrides the default text for the status line after refusing.

## Types

- `Decision`: `"allowed" | "always" | "refused"`

## Sample

```tsx
import { Approval } from "./approval";
import { CodeCommand } from "./code-block";

<Approval
  request="I need to run this command to update the sales summary."
  allowAlways
  insteadPlaceholder="e.g., only this month"
  style={{ width: 560 }}
>
  <CodeCommand command="make sales-summary PERIOD=2026-12 REGION=all --no-print-directory" />
</Approval>;
```
