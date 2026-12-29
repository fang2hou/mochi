# proposed-change

A change an agent proposes in running text, to accept or keep as is in its place, and a bar for several that belong together.

Not for: changed files (`file-changes`), or permission for an action (`approval`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz proposed-change
```

Files: `proposed-change.tsx`, `proposed-change.css`. Comes with: `agent-icons`, `badge`, `button`, `icon`, `part`, `press`, `text-difference`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ChangedText`: `before: string`, `after: string`, `whole?: boolean`; plus the props of `<span>`
  - `before`: Empty for a passage that is new.
  - `after`: Empty for one that goes.
  - `whole`: For a value, such as a date: it is exchanged as one, and not word by word.
- `ProposedChange`: `before: string`, `after: string`, `reason?: ReactNode`, `own?: boolean`, `onTake: () => void`, `onLeave: () => void`, `takeLabel?: string`, `leaveLabel?: string`, `ownText?: string`, `children?: ReactNode`; plus the props of `<div>`
  - `reason`: Why the agent proposes it, or what it follows from.
  - `own`: The user has written the passage by hand. Leave it out of `onTakeAll`: it is changed only by a press of its own.
  - `children`: In place of the running text, such as the rows of a table with `ChangedText` in them.
- `ChangeSummary`: `title: string`, `places: readonly ChangedPlace[]`, `outcome?: string`, `onPlace?: (id: string) => void`, `onTakeAll?: (() => void) | undefined`, `onLeaveAll: () => void`, `takeAllLabel?: string`, `leaveAllLabel?: string`; plus the props of `<div>`
  - `title`: What was asked for, in the words of the user.
  - `places`: The places that are still open.
  - `outcome`: What it comes to, such as the new sum.
  - `onTakeAll`: Without it nothing is left that may be taken together.

## Types

- `ChangedPlace`: `{ id: string; label: string }`

## Sample

```tsx
import { ChangedText } from "./proposed-change";

<ChangedText
  before="The workshop meets Tuesday at 9:00 AM in Room 4."
  after="The workshop meets Thursday at 9:00 AM in Room 4."
/>;
```
