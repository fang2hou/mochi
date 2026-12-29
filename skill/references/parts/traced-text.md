# traced-text

A text an agent wrote whose sentences lead back to their sources: a press lays the very words of the source on a sheet right below the sentence, and no line of the text moves. What is assumed or missing stands out before. A thread in the margin shows every place a change touches. Sheet and thread need 14 px of padding around the text. In place of the box below the paragraph, `StatementSource` is now the sheet and takes several statements in `of` and several `SourceQuote`; `CarriedWords` marks the words that carry each other; several facts in `place` are a list. A bar that rests over the text stands in the `scroll-margin-block` of the statements, and the sheet keeps clear of it.

Not for: small source numbers in an answer (`citation`), or single values (`agent-field`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz traced-text
```

Files: `traced-text.tsx`, `traced-text.css`. Comes with: `agent-icons`, `badge`, `button`, `icon`, `marked-text`, `part`, `presence`, `scroll-area`, `selected-lines`, `sheet-shape`, `thread-path`, `together`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `TracedText`: `open?: string | null`, `defaultOpen?: string`, `onOpenChange?: (open: string | undefined) => void`, `change?: readonly string[]`; plus the props of `<div>`
  - `open`: The statement whose source is shown.
  - `change`: The places a change runs through, by the ids of `Statement` and `ThreadPlace`: first the one it begins at. It rests while a source is open.
- `CarriedWords`: `of?: string`; plus the props of `<mark>`
  - `of`: In a source that carries several statements: the one these words belong to.
- `Statement`: `id: string`, `certainty?: StatementCertainty`, `flag?: string`; plus the props of `<span>`
  - `flag`: In place of the word the certainty brings.
- `ThreadPlace`: `id: string`; plus the props of `<div>`
- `SourceQuote`: `icon?: LucideIcon`, `title?: ReactNode`, `place?: ReactNode`, `before?: string`, `words?: string`, `after?: string`, `action?: ReactNode`; plus the props of `<div>`
  - `place`: Where in it: a page, a sheet, a minute. Several facts, such as who speaks and when, are a list.
  - `before`: The words around, and between them those the statement rests on. Several of them, or words for several statements, go into `children` as `CarriedWords`.
  - `action`: A button that opens the document there, or plays the moment.
- `StatementSource`: `of: string | readonly string[]`, `reason?: ReactNode`, `icon?: LucideIcon`, `title?: ReactNode`, `place?: ReactNode`, `before?: string`, `words?: string`, `after?: string`, `action?: ReactNode`; plus the props of `<div>`
  - `of`: The id of the statement, or of each one that rests on it. It stands anywhere in the text.
  - `reason`: Without a source: why the agent has written it all the same.
  - `place`: Where in it: a page, a sheet, a minute. Several facts, such as who speaks and when, are a list.
  - `before`: The words around, and between them those the statement rests on. Several of them, or words for several statements, go into `children` as `CarriedWords`.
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
    place={["Site manager", "12:40"]}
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
