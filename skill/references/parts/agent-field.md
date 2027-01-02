# agent-field

Shows a value filled in by an agent, with its source, previous value, or candidate readings when supplied. Provide `onCheck` to let users open the field and accept or correct the value.

Not for: a field the user fills in alone (`input` in a `field`), or open questions before the work (`questionnaire`).

```sh
npx @fang2hou/mochi@latest add agent-field
```

Files: `agent-field.tsx`, `agent-field.css`. Comes with: `agent-icons`, `badge`, `button`, `collapsible`, `feedback`, `glide`, `icon`, `input`, `metadata`, `number-groups`, `part`, `presence`, `press`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `AgentField`: plus the props of `<div>`
  - `label: string`: What the value is, such as “Invoice number”.
  - `value: string`: What the agent filled in, or an empty text where it found nothing.
  - `correction?: string`: What the user put in place of the value.
  - `asks?: string`: Why it needs a look, in one or two sentences. Without it the agent is certain and the field stays calm.
  - `flag?: string`: Your own word on the badge of a field that asks, such as “Changed”.
  - `source?: ReactNode`: Where the value comes from: the document and the place in it.
  - `before?: string`: What stood there before the agent changed it.
  - `readings?: readonly Reading[]`: The likely values where the agent could not decide, the likeliest first. One press takes one of them.
  - `onlyReadings?: boolean`: Leaves out the field to write in, where only one of the `readings` can be right.
  - `checked?: boolean`: Somebody has checked the value: the field is calm and shows a tick.
  - `onCheck?: (correction: string | undefined) => void`: Called when the value is accepted, with the `correction` if it was changed. Without it the field cannot be opened.
  - `onReopen?: () => void`: Called when the check is taken back, together with the correction.
  - `open?: boolean`: Opens and closes the field from outside. Without `onCheck` it stays closed.
  - `defaultOpen?: boolean`: Lets it start open; from then on it opens and closes by itself.
  - `onOpenChange?: (open: boolean) => void`: Called with the new state when it opens or closes.
  - `takesFocus?: boolean`: Moves the focus to its first button as it opens, for when the field before it has just been checked.
  - `onPoint?: (pointed: boolean) => void`: Called with `true` while the pointer or the focus is on the field, to light up its `place` in a `DocumentView`.
  - `acceptLabel?: string`: Your own words for the button that accepts the value as it is.
  - `saveLabel?: string`: Your own words for the button that saves the correction.
  - `reopenLabel?: string`: Your own words for the button that takes the check back.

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
