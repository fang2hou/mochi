# traced-text

A text an agent wrote whose sentences lead back to their sources by a thread in the margin; assumptions stand out. The thread needs 14 px of padding around the text. The same thread shows every place a change touches.

Not for: small source numbers in an answer (`citation`), or single values (`agent-field`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/traced-text
```

Files: `traced-text.tsx`, `traced-text.css`. Comes with: `agent-icons`, `badge`, `collapsible`, `icon`, `marked-text`, `part`, `thread-path`, `together`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `TracedText`: `open?: string | null`, `defaultOpen?: string`, `onOpenChange?: (open: string | undefined) => void`, `change?: readonly string[]`; plus the props of `<div>`
  - `open`: The statement whose source is shown.
  - `change`: The places a change runs through, by the ids of `Statement` and `ThreadPlace`: first the one it begins at. It rests while a source is open.
- `Statement`: `id: string`, `certainty?: StatementCertainty`, `flag?: string`; plus the props of `<span>`
  - `flag`: In place of the word the certainty brings.
- `ThreadPlace`: `id: string`; plus the props of `<div>`
- `StatementSource`: `of: string`, `icon?: LucideIcon`, `title?: ReactNode`, `place?: ReactNode`, `before?: string`, `words?: string`, `after?: string`, `reason?: ReactNode`, `action?: ReactNode`; plus the props of `<div>`
  - `of`: The id of the statement. It stands below the paragraph the statement is in.
  - `place`: Where in it: a page, a sheet, a minute.
  - `before`: The words around, and between them those the statement rests on, to which the thread leads.
  - `reason`: Without a source: why the agent has written it all the same.
  - `action`: A button that opens the document there, or plays the moment.

## Types

- `StatementCertainty`: `"sourced" | "assumed" | "missing"`

## Sample

```tsx
import { FileText, Mic } from "lucide-react";
import { Statement, StatementSource, TracedText } from "./traced-text";

<TracedText defaultOpen="opening" style={{ width: 480 }}>
  <p style={{ margin: 0 }}>
    <Statement id="opening">
      The cafe opens June 3, two weeks before summer break.
    </Statement>{" "}
    <Statement id="seats">
      It seats 40 guests, including 16 on the patio.
    </Statement>
  </p>
  <StatementSource
    of="opening"
    icon={Mic}
    title="Site meeting"
    place="12:40"
    before="As long as the kitchen equipment arrives on time, "
    words="we can open two weeks before summer break"
    after=", no earlier."
  />
  <StatementSource
    of="seats"
    icon={FileText}
    title="Floor plan"
    place="Page 2"
    before="24 seats indoors, "
    words="16 seats on the patio"
    after=", all covered by the awning."
  />
</TracedText>;
```
