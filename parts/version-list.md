# version-list

The versions of a text, to look at and restore.

Not for: points of a conversation (`marker`), or versions of a sent message (`message-editor`).

```sh
npx @fang2hou/mochi@latest add version-list
```

Files: `version-list.tsx`, `version-list.css`. Comes with: `agent-icons`, `button`, `icon`, `part`, `scroll-area`, `time-format`, `ui-text`, `use-time-zone`.

## Components

- `VersionList`: plus the props of `<div>`
  - `versions: readonly TextVersion[]`: Saved versions ordered newest first, with the first item representing the active version.
  - `shown?: string`: The ID of the version currently being previewed.
  - `onShow: (id: string) => void`: Called with the ID of a clicked version to preview it.
  - `onReturn?: (id: string) => void`: Called with the ID of an older version to restore. Append it as a new version so history is preserved.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering.
  - `label?: string`: Overrides the default accessible name.
  - `currentText?: string`: Overrides the default text for the active version badge.
  - `returnLabel?: string`: Overrides the default label of the restore-version button.

## Types

- `TextVersion`: `{ id: string; name: string; at: number; byAgent?: boolean; extent?: string }`

## Sample

```tsx
import { VersionList } from "./version-list";

<VersionList
  style={{ width: 340 }}
  versions={versions}
  shown={shown}
  onShow={setShown}
  onReturn={(id) => {
    const name = versions.find((version) => version.id === id)?.name ?? "";
    const next = String(versions.length + 1);
    setVersions([
      { id: next, name: (name) => `Restored: ${name}`(name), at: Date.now() },
      ...versions,
    ]);
    setShown(next);
  }}
/>;
```
