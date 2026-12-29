# approval

Inline permission prompt before an agent acts; the chosen decision replaces the buttons. Includes an input for alternative instructions unless `hideReply` is set.

Not for: confirming a user-triggered action (`alert-dialog`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz approval
```

Files: `approval.tsx`, `approval.css`. Comes with: `announcement`, `button`, `composer-keys`, `content-transition`, `feedback`, `icon`, `metadata`, `part`, `textarea`, `together`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Approval`: `request: string`, `facts?: readonly (readonly [name: string, value: ReactNode])[]`, `children?: ReactNode`, `decision?: Decision`, `onDecide?: (decision: Decision, words?: string) => void`, `reply?: string`, `hideReply?: boolean`, `allowAlways?: boolean`, `decidedBy?: readonly ReactNode[]`, `allowLabel?: string`, `alwaysLabel?: string`, `refuseLabel?: string`, `insteadLabel?: string`, `insteadPlaceholder?: string`, `allowedText?: string`, `alwaysText?: string`, `refusedText?: string`; plus the props of `<section>`
  - `request`: What the agent wants to do, in one sentence.
  - `facts`: What one has to know to decide: to whom, how many, when.
  - `children`: Below the facts, such as a command (`CodeCommand`) or the text of a mail.
  - `decision`: Without it the part remembers the answer itself.
  - `onDecide`: `words` is what the user wrote in the field, with a refusal or with a yes. Give it to the agent with the answer.
  - `reply`: What was said with it, where `decision` comes from outside.
  - `hideReply`: Leaves out the field for the user's own words, where only a yes or a no makes sense, such as a consent.
  - `allowAlways`: Offers to stop asking about this kind of thing.
  - `decidedBy`: Beside the decision: who took it, and when.
  - `insteadLabel`: The name of the field, and another hint in it, such as an example.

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
