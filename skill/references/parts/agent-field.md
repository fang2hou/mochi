# agent-field

Shows a value filled in by an agent, with its source, previous value, or candidate readings when supplied. Provide `onCheck` to let users open the field and accept or correct the value.

Not for: a field the user fills in alone (`input` in a `field`), or open questions before the work (`questionnaire`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz agent-field
```

Files: `agent-field.tsx`, `agent-field.css`. Comes with: `agent-icons`, `badge`, `button`, `collapsible`, `feedback`, `glide`, `icon`, `input`, `metadata`, `number-groups`, `part`, `presence`, `press`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `AgentField`: `label: string`, `value: string`, `correction?: string`, `asks?: string`, `flag?: string`, `source?: ReactNode`, `before?: string`, `readings?: readonly Reading[]`, `onlyReadings?: boolean`, `checked?: boolean`, `onCheck?: (correction: string | undefined) => void`, `onReopen?: () => void`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`, `takesFocus?: boolean`, `onPoint?: (pointed: boolean) => void`, `acceptLabel?: string`, `saveLabel?: string`, `reopenLabel?: string`; plus the props of `<div>`
  - `value`: What the agent filled in. Empty where it found nothing.
  - `correction`: What the person put in its place.
  - `asks`: Why it needs a look, in one or two sentences. Without it the agent is certain and the field stays calm.
  - `flag`: The word on the badge of a field that asks, such as "Changed".
  - `source`: Where the value comes from: the document and the place in it.
  - `before`: What stood there before the agent changed it.
  - `readings`: The likely values where the agent could not decide, the likeliest first. One press takes one of them.
  - `onlyReadings`: Leaves out the field to write in, where only the readings make sense.
  - `onCheck`: `correction` is missing where the value stays as the agent filled it in. Without it the field cannot be opened.
  - `onReopen`: Takes the check and the correction back.
  - `takesFocus`: As it opens, the focus goes to its first button: the field before it has just been checked.
  - `onPoint`: The pointer or the focus is on the field, for `place` of a `DocumentView`.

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
