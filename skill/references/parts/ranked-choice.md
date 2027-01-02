# ranked-choice

Ranks three options by the criteria users prioritize. Prioritized criteria expand in each option’s score display, and the options reorder. Each option can show a reason and a drawback.

Not for: options told only by how they differ (`radio-group`), or a long list of results (`list`, `data-table`).

```sh
npx @fang2hou/mochi@latest add ranked-choice
```

Files: `ranked-choice.tsx`, `ranked-choice.css`. Comes with: `agent-icons`, `badge`, `feedback`, `glide`, `icon`, `part`, `presence`, `press`, `ranking`, `skeleton`, `toggle`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`.

## Components

- `RankedChoice`: plus the props of `<div>`
  - `label: string`: The accessible name describing what is being compared.
  - `items: readonly RankedOption[]`: The options to compare, typically three, along with their scores for each criterion.
  - `criteria: readonly Criterion[]`: The three to five evaluation criteria, ordered to match the segments in each bar.
  - `counting?: readonly string[]`: The controlled IDs of the criteria given extra weight.
  - `defaultCounting?: readonly string[]`: The initial IDs of the criteria given extra weight, when uncontrolled.
  - `onCountingChange?: (counting: string[]) => void`: Called with all weighted criteria IDs whenever one is toggled.
  - `value?: string | null`: The selected option, or `null` for none. Defaults to the top-ranked item initially.
  - `defaultValue?: string`: The initial selected option when uncontrolled, instead of the top-ranked item.
  - `onValueChange?: (value: string) => void`: Called with the next value whenever the selection changes.
  - `name?: string`: The field name submitted with form data.
  - `required?: boolean`: Requires a value before the form can be submitted.
  - `because?: ReactNode`: A one-sentence explanation of why the current top option leads.
  - `pending?: number`: The number of additional options still loading, rendered as skeletons.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `countingLabel?: string`: Overrides the default text for the criteria heading.
  - `firstText?: string`: Overrides the default text for the badge on the leading option.
  - `drawbackLabel?: string`: Overrides the default text for an option's drawback. Read by screen readers.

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
