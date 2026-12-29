# finding-list

What an agent took from a document or a recording, a fact per line, each leading to its place in a `document-view` or `recording`.

Not for: the numbered sources of an answer (`citation`), or values to be checked (`agent-field`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz finding-list
```

Files: `finding-list.tsx`, `finding-list.css`. Comes with: `icon`, `part`. npm: `lucide-react@^1.91.0`.

## Components

- `FindingList`: `label: string`, `findings: readonly Finding[]`, `current?: string`, `onSelect?: (id: string) => void`; plus the props of `<ul>`
  - `current`: The one whose place is shown.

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
