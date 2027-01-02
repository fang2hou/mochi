# traced-text

Selecting a statement shows its source passage without shifting the text. Assumed or missing information is marked before selection. A line in the margin connects regions a change affects. Keep 14 px of padding around the text. `StatementSource` supports multiple statement IDs in `of` and multiple `SourceQuote` children. Use `EvidenceHighlight` to mark corresponding words in the statement and its source, and a list for multiple facts in `place`. Set the statements’ `scroll-margin-block` to account for any fixed bar over the text.

Not for: small source numbers in an answer (`citation`), or single values (`agent-field`).

```sh
npx @fang2hou/mochi@latest add traced-text
```

Files: `traced-text.tsx`, `traced-text.css`. Comes with: `agent-icons`, `badge`, `button`, `icon`, `marked-text`, `part`, `presence`, `scroll-area`, `selected-lines`, `sheet-shape`, `thread-path`, `together`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `TracedText`: plus the props of `<div>`
  - `open?: string | null`: The ID of the statement whose source popover is open, or `null` for none.
  - `defaultOpen?: string`: The ID of the statement whose source opens initially, when uncontrolled.
  - `onOpenChange?: (open: string | undefined) => void`: Called with the ID of the statement whose source opens, or `undefined` when closed.
  - `change?: readonly string[]`: Ordered IDs of all elements affected by an edit, starting from the origin, linked by a margin thread.
- `EvidenceHighlight`: plus the props of `<mark>`
  - `of?: string`: The ID of the statement supported by this highlight within a multi-statement source.
- `Statement`: plus the props of `<span>`
  - `id: string`: Unique identifier linking the statement to its `StatementSource` and any `change` thread.
  - `certainty?: StatementCertainty`: Confidence level: `sourced` is backed by a citation, `assumed` is inferred by the agent, and `missing` lacks required data.
  - `flag?: string`: Overrides the default badge word determined by `certainty`.
- `ChangeAnchor`: plus the props of `<div>`
  - `id: string`: Unique identifier used by `change` to connect this element.
- `SourceQuote`: plus the props of `<div>`
  - `icon?: LucideIcon`: An icon indicating the source type, such as an email or spreadsheet.
  - `title?: ReactNode`: The title of the source document.
  - `place?: ReactNode`: Location within the source (such as a page, sheet, or timestamp) or a list of multiple locations.
  - `before?: string`: Surrounding context appearing immediately before the cited excerpt.
  - `words?: string`: The exact cited excerpt supporting the statement, rendered highlighted.
  - `after?: string`: Surrounding context appearing immediately after the cited excerpt.
  - `action?: ReactNode`: An action button to open the source at that location or play the timestamp.
- `StatementSource`: plus the props of `<div>`
  - `of: string | readonly string[]`: The statement ID, or list of IDs, backed by this source.
  - `reason?: ReactNode`: Explains why the agent included an unsourced statement.
  - `icon?: LucideIcon`: An icon indicating the source type, such as an email or spreadsheet.
  - `title?: ReactNode`: The title of the source document.
  - `place?: ReactNode`: Location within the source (such as a page, sheet, or timestamp) or a list of multiple locations.
  - `before?: string`: Surrounding context appearing immediately before the cited excerpt.
  - `words?: string`: The exact cited excerpt supporting the statement, rendered highlighted.
  - `after?: string`: Surrounding context appearing immediately after the cited excerpt.
  - `action?: ReactNode`: An action button to open the source at that location or play the timestamp.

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
