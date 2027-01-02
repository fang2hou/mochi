# finding-list

What an agent took from a document or a recording, a fact per line, each leading to its place in a `document-view` or `recording`.

Not for: the numbered sources of an answer (`citation`), or values to be checked (`agent-field`).

```sh
npx @fang2hou/mochi@latest add finding-list
```

Files: `finding-list.tsx`, `finding-list.css`. Comes with: `icon`, `part`. npm: `lucide-react@^1.91.0`.

## Components

- `FindingList`: plus the props of `<ul>`
  - `label: string`: The accessible name describing the list of findings.
  - `findings: readonly Finding[]`: The findings to display, each with its `id`, text, and source location.
  - `current?: string`: The ID of the finding whose source location is currently shown.
  - `onSelect?: (id: string) => void`: Called with the clicked finding's ID to reveal its location. Omit it to render items as non-interactive rows.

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
