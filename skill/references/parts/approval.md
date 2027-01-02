# approval

Inline permission prompt before an agent acts; the chosen decision replaces the buttons. Includes an input for alternative instructions unless `hideReply` is set.

Not for: confirming a user-triggered action (`alert-dialog`).

```sh
npx @fang2hou/mochi@latest add approval
```

Files: `approval.tsx`, `approval.css`. Comes with: `announcement`, `button`, `composer-keys`, `content-transition`, `feedback`, `icon`, `metadata`, `part`, `textarea`, `together`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Approval`: plus the props of `<section>`
  - `request: string`: What the agent wants to do, in one sentence.
  - `facts?: readonly (readonly [name: string, value: ReactNode])[]`: What one has to know to decide, as pairs of name and value: to whom, how many, when.
  - `children?: ReactNode`: Below the facts, such as a command (`CodeCommand`) or the text of a mail.
  - `decision?: Decision`: The answer, where the app keeps it. Without it the part remembers the answer itself.
  - `onDecide?: (decision: Decision, words?: string) => void`: Called with the answer and with the `words` the user wrote beside it. Give both to the agent.
  - `reply?: string`: What the user said with the answer, where `decision` comes from outside.
  - `hideReply?: boolean`: Leaves out the field for the user's own words, for a plain yes or no such as a consent.
  - `allowAlways?: boolean`: Adds a button that allows this kind of thing from now on, without asking again.
  - `decidedBy?: readonly ReactNode[]`: Who took the decision and when, shown beside it.
  - `allowLabel?: string`: Your own words for the button that allows it once.
  - `alwaysLabel?: string`: Your own words for the button that always allows it.
  - `refuseLabel?: string`: Your own words for the button that refuses it.
  - `insteadLabel?: string`: The name of the field in which the user says what to do instead.
  - `insteadPlaceholder?: string`: The hint in the empty field, such as an example. Without it `insteadLabel` stands there.
  - `allowedText?: string`: Your own words for the line once it is allowed.
  - `alwaysText?: string`: Your own words for the line once it is always allowed.
  - `refusedText?: string`: Your own words for the line once it is refused.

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
