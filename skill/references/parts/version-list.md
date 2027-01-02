# version-list

The versions of a text, to look at and restore.

Not for: points of a conversation (`marker`), or versions of a sent message (`message-editor`).

```sh
npx @fang2hou/mochi@latest add version-list
```

Files: `version-list.tsx`, `version-list.css`. Comes with: `agent-icons`, `button`, `icon`, `part`, `scroll-area`, `time-format`, `ui-text`, `use-time-zone`.

## Components

- `VersionList`: plus the props of `<div>`
  - `versions: readonly TextVersion[]`: The versions, the newest first. The first is the one in use.
  - `shown?: string`: The id of the version that is looked at.
  - `onShow: (id: string) => void`: Called with the id of the version that was pressed, to show it.
  - `onReturn?: (id: string) => void`: Called with the id when an earlier version is brought back. Add it as a new one, so that nothing gets lost.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Without it that of the reader holds, which a server does not know.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `currentText?: string`: Your own words for the version in use.
  - `returnLabel?: string`: Your own words for the button that brings the version back.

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
