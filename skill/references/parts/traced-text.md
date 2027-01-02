# traced-text

Selecting a statement shows its source passage without shifting the text. Assumed or missing information is marked before selection. A line in the margin connects regions a change affects. Keep 14 px of padding around the text. `StatementSource` supports multiple statement IDs in `of` and multiple `SourceQuote` children. Use `EvidenceHighlight` to mark corresponding words in the statement and its source, and a list for multiple facts in `place`. Set the statements’ `scroll-margin-block` to account for any fixed bar over the text.

Not for: small source numbers in an answer (`citation`), or single values (`agent-field`).

```sh
npx @fang2hou/mochi@latest add traced-text
```

Files: `traced-text.tsx`, `traced-text.css`. Comes with: `agent-icons`, `badge`, `button`, `icon`, `marked-text`, `part`, `presence`, `scroll-area`, `selected-lines`, `sheet-shape`, `thread-path`, `together`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `TracedText`: plus the props of `<div>`
  - `open?: string | null`: The id of the statement whose source is shown, or `null` for none.
  - `defaultOpen?: string`: The id of the statement whose source is shown at the beginning.
  - `onOpenChange?: (open: string | undefined) => void`: Called with the id of the statement whose source opens, or `undefined` when it closes.
  - `change?: readonly string[]`: The ids of everything a change reaches, the one it starts from first. A thread in the margin joins them.
- `EvidenceHighlight`: plus the props of `<mark>`
  - `of?: string`: The id of the statement these words belong to, in a source that carries several.
- `Statement`: plus the props of `<span>`
  - `id: string`: The id by which its `StatementSource` and a `change` find it.
  - `certainty?: StatementCertainty`: `sourced` has a source, `assumed` is the agent's own guess, `missing` lacks what it needs.
  - `flag?: string`: Your own word in place of the one `certainty` brings.
- `ChangeAnchor`: plus the props of `<div>`
  - `id: string`: The id by which a `change` finds it.
- `SourceQuote`: plus the props of `<div>`
  - `icon?: LucideIcon`: The icon for the kind of source, such as a mail or a sheet.
  - `title?: ReactNode`: The name of the source.
  - `place?: ReactNode`: Where in the source it stands: a page, a sheet, a minute. Several facts are a list.
  - `before?: string`: The words of the source before those the statement rests on.
  - `words?: string`: The words the statement rests on, which are lit.
  - `after?: string`: The words of the source after them.
  - `action?: ReactNode`: A button that opens the document there, or plays the moment.
- `StatementSource`: plus the props of `<div>`
  - `of: string | readonly string[]`: The id of the statement, or of each one that rests on this source.
  - `reason?: ReactNode`: Without a source, why the agent has written it all the same.
  - `icon?: LucideIcon`: The icon for the kind of source, such as a mail or a sheet.
  - `title?: ReactNode`: The name of the source.
  - `place?: ReactNode`: Where in the source it stands: a page, a sheet, a minute. Several facts are a list.
  - `before?: string`: The words of the source before those the statement rests on.
  - `words?: string`: The words the statement rests on, which are lit.
  - `after?: string`: The words of the source after them.
  - `action?: ReactNode`: A button that opens the document there, or plays the moment.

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
