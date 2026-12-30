# ranked-choice

Ranks three options by the criteria users prioritize. Prioritized criteria expand in each option’s score display, and the options reorder. Each option can show a reason and a drawback.

Not for: options told only by how they differ (`radio-group`), or a long list of results (`list`, `data-table`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz ranked-choice
```

Files: `ranked-choice.tsx`, `ranked-choice.css`. Comes with: `agent-icons`, `badge`, `feedback`, `glide`, `icon`, `part`, `presence`, `press`, `ranking`, `skeleton`, `toggle`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`.

## Components

- `RankedChoice`: `label: string`, `items: readonly RankedOption[]`, `criteria: readonly Criterion[]`, `counting?: readonly string[]`, `defaultCounting?: readonly string[]`, `onCountingChange?: (counting: string[]) => void`, `value?: string | null`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `name?: string`, `required?: boolean`, `because?: ReactNode`, `pending?: number`, `disabled?: boolean`, `countingLabel?: string`, `firstText?: string`, `drawbackLabel?: string`; plus the props of `<div>`
  - `items`: Three as a rule.
  - `criteria`: Three to five, in the order in which their pieces lie in every strand.
  - `counting`: Which of them count more.
  - `name`: The name in a form.
  - `because`: One sentence on why this one leads now.
  - `pending`: So many more are still being looked for.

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
