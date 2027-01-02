# agent-field

Shows a value filled in by an agent, with its source, previous value, or candidate readings when supplied. Provide `onCheck` to let users open the field and accept or correct the value.

Not for: a field the user fills in alone (`input` in a `field`), or open questions before the work (`questionnaire`).

```sh
npx @fang2hou/mochi@latest add agent-field
```

Files: `agent-field.tsx`, `agent-field.css`. Comes with: `agent-icons`, `badge`, `button`, `collapsible`, `feedback`, `glide`, `icon`, `input`, `metadata`, `number-groups`, `part`, `presence`, `press`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `AgentField`: plus the props of `<div>`
  - `label: string`: The field label, such as “Invoice number”.
  - `value: string`: The value extracted by the agent, or an empty string if none was found.
  - `correction?: string`: The user-provided replacement value.
  - `asks?: string`: A one- or two-sentence prompt explaining why review is needed. By default, the agent is confident and the field stays unflagged.
  - `flag?: string`: Overrides the default text for the review badge, such as “Changed”.
  - `source?: ReactNode`: The source reference showing the document and location where the value was found.
  - `before?: string`: The previous value before the agent modified it.
  - `readings?: readonly Reading[]`: Candidate values ranked from most to least likely when the agent is uncertain; pressing one selects it.
  - `onlyReadings?: boolean`: Hides the free-text input when only one of the `readings` can be valid.
  - `checked?: boolean`: Marks the value as reviewed, clearing the prompt state and showing a checkmark.
  - `onCheck?: (correction: string | undefined) => void`: Called when the user confirms the value, passing `correction` if edited. Omit it to keep the field non-interactive.
  - `onReopen?: () => void`: Called when the user undoes their review, clearing the confirmation and any correction.
  - `open?: boolean`: The controlled open state. Stays closed if `onCheck` is omitted.
  - `defaultOpen?: boolean`: Opens it initially when uncontrolled.
  - `onOpenChange?: (open: boolean) => void`: Called with the next open state when it opens or closes.
  - `takesFocus?: boolean`: Moves focus to the first action button on open. Use it when the previous field has just been reviewed.
  - `onPoint?: (pointed: boolean) => void`: Called with `true` while hovered or focused so its corresponding `place` can be highlighted in `DocumentView`.
  - `acceptLabel?: string`: Overrides the default label of the button that accepts the value as is.
  - `saveLabel?: string`: Overrides the default label of the save correction button.
  - `reopenLabel?: string`: Overrides the default label of the button that undoes the review.

## Types

- `Reading`: `{ value: string; note?: string; source?: string; fits?: boolean }`

## Sample

```tsx
import { AgentField } from "./agent-field";

<AgentField
  label="Street"
  value="2150 Mill Street"
  checked
  style={{ width: 420 }}
/>;
```
