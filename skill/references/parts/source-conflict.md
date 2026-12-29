# source-conflict

Two sources that contradict each other, side by side in their own words, for the user to decide.

Not for: choosing between ways to do something (`alternatives`), or questions before the work (`questionnaire`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz source-conflict
```

Files: `source-conflict.tsx`, `source-conflict.css`. Comes with: `button`, `feedback`, `icon`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `SourceConflict`: `title: string`, `sources: readonly ConflictingSource[]`, `value?: string`, `onValueChange?: (value: string | undefined) => void`, `locked?: boolean`, `chosenText?: string`, `changeLabel?: string`; plus the props of `<section>`
  - `title`: What they differ about, as a question.
  - `locked`: It is settled and stays as a record.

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
