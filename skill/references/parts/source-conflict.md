# source-conflict

Two sources that contradict each other, side by side in their own words, for the user to decide.

Not for: choosing between ways to do something (`radio-group`), or questions before the work (`questionnaire`).

```sh
npx @fang2hou/mochi@latest add source-conflict
```

Files: `source-conflict.tsx`, `source-conflict.css`. Comes with: `button`, `feedback`, `icon`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `SourceConflict`: plus the props of `<section>`
  - `title: string`: What the sources differ about, as a question.
  - `sources: readonly ConflictingSource[]`: The two sources, each with its `value`, its words and where they come from.
  - `value?: string`: The `value` of the source that was taken.
  - `onValueChange?: (value: string | undefined) => void`: Called with the source that was taken, or with `undefined` when the decision is taken back.
  - `locked?: boolean`: Says that it is settled: it stays as a record and can no longer be changed.
  - `chosenText?: string`: Your own words for the source that was taken.
  - `changeLabel?: string`: Your own words for the button that takes the decision back.

## Types

- `ConflictingSource`: `{ value: string; label: string; icon?: LucideIcon; source: string; place?: string; quote?: string; action?: ReactNode; choose: string }`

## Sample

```tsx
import { FileText } from "lucide-react";
import { SourceConflict } from "./source-conflict";

<SourceConflict
  style={{ width: 520 }}
  title="How many guests are coming?"
  value="15"
  locked
  sources={[
    {
      value: "12",
      label: "12 guests",
      icon: FileText,
      source: "Guest list",
      place: "Row 14",
      choose: "Plan for 12",
    },
    {
      value: "15",
      label: "15 guests",
      icon: FileText,
      source: "Email from Nora",
      place: "Yesterday",
      choose: "Plan for 15",
    },
  ]}
/>;
```
