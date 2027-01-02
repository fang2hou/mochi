# file-changes

Files changed by an agent, grouped by folder with lines added and removed.

Not for: a folder’s file list (`list`) or message attachments (`attachment`).

```sh
npx @fang2hou/mochi@latest add file-changes
```

Files: `file-changes.tsx`, `file-changes.css`. Comes with: `collapsible`, `file-name`, `file-tree`, `icon`, `locale`, `part`, `press`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `FileChanges`: plus the props of `<section>`
  - `files: readonly ChangedFile[]`: The changed files with their path and the number of lines added and removed.
  - `title?: string`: Your own heading, in place of the built-in one with the number of files.
  - `onOpenFile?: (file: ChangedFile) => void`: Called with the file that was pressed, to show what changed in it. Without it the files are no buttons.

## Types

- `ChangedFile`: `{ path: string; change?: "added" | "edited" | "deleted"; added?: number; removed?: number }`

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
