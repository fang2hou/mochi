# ranked-choice

Ranks three options by the criteria users prioritize. Prioritized criteria expand in each option’s score display, and the options reorder. Each option can show a reason and a drawback.

Not for: options told only by how they differ (`radio-group`), or a long list of results (`list`, `data-table`).

```sh
npx @fang2hou/mochi@latest add ranked-choice
```

Files: `ranked-choice.tsx`, `ranked-choice.css`. Comes with: `agent-icons`, `badge`, `feedback`, `glide`, `icon`, `part`, `presence`, `press`, `ranking`, `skeleton`, `toggle`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`.

## Components

- `RankedChoice`: plus the props of `<div>`
  - `label: string`: What is chosen between, for a screen reader.
  - `items: readonly RankedOption[]`: The things to choose from, three as a rule, each with how well it does in every criterion.
  - `criteria: readonly Criterion[]`: The three to five criteria, in the order of their pieces in every strand.
  - `counting?: readonly string[]`: The criteria that count more, by their id, where the app keeps them.
  - `defaultCounting?: readonly string[]`: The criteria that count more at the beginning, by their id.
  - `onCountingChange?: (counting: string[]) => void`: Called with all criteria that count more when one is pressed.
  - `value?: string | null`: The thing that is chosen, or `null` for none. Without it the first one is at the beginning.
  - `defaultValue?: string`: The thing that is chosen at the beginning, in place of the first one.
  - `onValueChange?: (value: string) => void`: Called with the new value whenever it changes.
  - `name?: string`: The name under which the form sends the value.
  - `required?: boolean`: Has to be filled in before the form can be sent.
  - `because?: ReactNode`: Why this one leads now, in one sentence.
  - `pending?: number`: How many more are still being looked for; a skeleton stands for each.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `countingLabel?: string`: Your own words for the heading over the criteria.
  - `firstText?: string`: Your own words for the badge on the first one.
  - `drawbackLabel?: string`: Your own words for the drawback of a thing, for a screen reader.

## Types

- `RankedOption`: `{ value: string; label: string; price?: string; picture?: ReactNode; scores: Scores; facts?: Readonly<Record<string, string>>; reason?: string; drawback?: string }`
- `Scores`: `Readonly<Record<string, number | undefined>>`
- `Criterion`: `{ id: string; label: string; weight?: number }`

## Sample

```tsx
import { RankedChoice } from "./ranked-choice";

<RankedChoice
  style={{ width: 460 }}
  label="Desk lamps"
  pending={2}
  criteria={[
    { id: "bright", label: "Brighter" },
    { id: "small", label: "Smaller" },
  ]}
  items={[
    {
      value: "arm",
      label: "Long Arm",
      price: "$64",
      scores: { bright: 1, small: 0.3 },
      reason: "Lights a full desk, even across two monitors.",
    },
  ]}
/>;
```
