# file-changes

Files changed by an agent, grouped by folder with lines added and removed.

Not for: the changed lines themselves (`code-changes`), a folder’s file list (`list`) or message attachments (`attachment`).

```sh
npx @fang2hou/mochi@latest add file-changes
```

Files: `file-changes.tsx`, `file-changes.css`. Comes with: `collapsible`, `file-name`, `file-tree`, `icon`, `locale`, `part`, `press`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `LineCounts`
  - `added?: number | undefined`: How many lines were added.
  - `removed?: number | undefined`: How many lines were removed.
- `FileChanges`: plus the props of `<section>`
  - `files: readonly ChangedFile[]`: The modified files, including each file's path and added or removed line counts.
  - `title?: string`: Overrides the default heading that shows the file count.
  - `form?: "card" | "plain"`: `card` has its own frame and a heading with the totals, `plain` lists the files alone, for a side panel.
  - `current?: string | undefined`: The path of the file that is open, which is highlighted.
  - `onOpenFile?: (file: ChangedFile) => void`: Called with the clicked file to view its diff. Omit it to render rows as static items instead of buttons.

## Types

- `ChangedFile`: `{ path: string; change?: "added" | "edited" | "deleted" | "unchanged"; added?: number; removed?: number; reviewed?: boolean }`

## Sample

```tsx
import { FileChanges } from "./file-changes";

<FileChanges
  style={{ width: 560 }}
  files={[
    { path: "site/pages/contact/form.tsx", added: 38, removed: 12 },
    { path: "site/pages/contact/thanks.tsx", change: "added", added: 27 },
    { path: "site/styles/form.css", added: 9, removed: 4 },
  ]}
/>;
```
