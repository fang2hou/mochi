# alternatives

Two or three ways to do the same thing, each told by how it differs from the chosen one, with the reason an agent gives for it. A press takes it at once.

Not for: settings of a form (`radio-group`), or a long list to search (`combobox`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz alternatives
```

Files: `alternatives.tsx`, `alternatives.css`. Comes with: `agent-icons`, `badge`, `feedback`, `icon`, `part`, `press`, `text-morph`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Alternatives`: `label: string`, `items: readonly Alternative[]`, `value?: string | null`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `name?: string`, `required?: boolean`, `disabled?: boolean`, `chosenText?: string`, `recommendedText?: string`; plus the props of `<div>`
  - `items`: Two or three; more of them belong in a list.
  - `name`: The name in a form.

## Types

- `Alternative`: `{ value: string; label: string; note?: string; differences?: readonly string[]; reason?: ReactNode; recommended?: boolean; gone?: string }`

## Sample

```tsx
import { Alternatives } from "./alternatives";

<Alternatives
  style={{ width: 480 }}
  label="Suggested times"
  defaultValue="tuesday"
  items={[
    {
      value: "tuesday",
      label: "17:00–18:00",
      note: "Tuesday, January 26",
      reason: "Everyone is free, nobody starts before 9:00",
      recommended: true,
    },
    {
      value: "wednesday",
      label: "17:00–18:00",
      note: "Wednesday, January 27",
      reason: "Everyone is free, Grace comes straight from another meeting",
    },
  ]}
/>;
```
