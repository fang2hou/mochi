# finding-list

What an agent took from a document or a recording, a fact per line, each leading to its place in a `document-view` or `recording`.

Not for: the numbered sources of an answer (`citation`), or values to be checked (`agent-field`).

```sh
npx @fang2hou/mochi@latest add finding-list
```

Files: `finding-list.tsx`, `finding-list.css`. Comes with: `icon`, `part`. npm: `lucide-react@^1.91.0`.

## Components

- `FindingList`: plus the props of `<ul>`
  - `label: string`: What the findings are, for a screen reader.
  - `findings: readonly Finding[]`: What was found, each with its `id`, its text and its place in the source.
  - `current?: string`: The id of the finding whose place is shown.
  - `onSelect?: (id: string) => void`: Called with the id of the finding that was pressed, to show its place. Without it they are no buttons.

## Types

- `Finding`: `{ id: string; kind?: string; text: ReactNode; place?: string; plays?: boolean; open?: boolean }`

## Sample

```tsx
import { FindingList } from "./finding-list";

<FindingList
  label="From the lease"
  findings={[
    { id: "rent", text: "Rent of $2,400 a month" },
    { id: "notice", text: "Three months’ notice" },
  ]}
/>;
```
