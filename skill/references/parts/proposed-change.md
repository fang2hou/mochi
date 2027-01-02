# proposed-change

A change an agent proposes in running text, to accept or keep as is in its place, and a bar for several that belong together.

Not for: changed files (`file-changes`), or permission for an action (`approval`).

```sh
npx @fang2hou/mochi@latest add proposed-change
```

Files: `proposed-change.tsx`, `proposed-change.css`. Comes with: `agent-icons`, `badge`, `button`, `icon`, `part`, `press`, `text-difference`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ChangedText`: plus the props of `<span>`
  - `before: string`: The words that go. Empty for a passage that is new.
  - `after: string`: The words that come. Empty for a passage that goes.
  - `whole?: boolean`: Exchanges the text as one and not word by word, for a value such as a date.
- `ProposedChange`: plus the props of `<div>`
  - `before: string`: The passage as it is now. Empty for one that is new.
  - `after: string`: The passage as the agent proposes it. Empty for one that goes.
  - `reason?: ReactNode`: Why the agent proposes it, or what it follows from.
  - `own?: boolean`: Marks a passage the user has written by hand. Leave it out of `onTakeAll`, so that only its own button changes it.
  - `onTake: () => void`: Called when the change is taken.
  - `onLeave: () => void`: Called when the change is left.
  - `takeLabel?: string`: Your own words for the button that takes the change.
  - `leaveLabel?: string`: Your own words for the button that leaves it.
  - `ownText?: string`: Your own words for the badge of a passage written by hand.
  - `children?: ReactNode`: In place of the running text, such as the rows of a table with `ChangedText` in them.
- `ChangeSummary`: plus the props of `<div>`
  - `title: string`: What was asked for, in the words of the user.
  - `places: readonly ChangedPlace[]`: The places that are still open, each with its `id` and its name.
  - `outcome?: string`: What it comes to, such as the new sum.
  - `onPlace?: (id: string) => void`: Called with the id of the place that was pressed, to bring it into view.
  - `onTakeAll?: (() => void) | undefined`: Called when all changes are taken. Without it the button is not there, for when nothing is left to take together.
  - `onLeaveAll: () => void`: Called when all changes are left.
  - `takeAllLabel?: string`: Your own words for the button that takes all changes.
  - `leaveAllLabel?: string`: Your own words for the button that leaves all changes.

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
