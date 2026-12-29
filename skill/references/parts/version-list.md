# version-list

The versions of a text, to look at and restore.

Not for: points of a conversation (`checkpoint`), or versions of a sent message (`message-editor`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz version-list
```

Files: `version-list.tsx`, `version-list.css`. Comes with: `agent-icons`, `badge`, `button`, `icon`, `part`, `time-format`, `ui-text`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `VersionList`: `versions: readonly TextVersion[]`, `shown?: string`, `onShow: (id: string) => void`, `onReturn?: (id: string) => void`, `timeZone?: string`, `label?: string`, `currentText?: string`, `returnLabel?: string`; plus the props of `<ol>`
  - `versions`: The newest first; the first is the one in use.
  - `shown`: The one that is looked at.
  - `onReturn`: Brings an earlier one back. Add it as a new version, so that nothing gets lost.
  - `timeZone`: Such as "Asia/Tokyo"; without it the zone of the reader holds, which a server does not know.

## Types

- `TextVersion`: `{ id: string; name: string; at: number; byAgent?: boolean }`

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
