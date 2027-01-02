# proposed-change

A change an agent proposes in running text, to accept or keep as is in its place, and a bar for several that belong together.

Not for: changed files (`file-changes`), or permission for an action (`approval`).

```sh
npx @fang2hou/mochi@latest add proposed-change
```

Files: `proposed-change.tsx`, `proposed-change.css`. Comes with: `agent-icons`, `badge`, `button`, `icon`, `part`, `press`, `text-difference`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ChangedText`: plus the props of `<span>`
  - `before: string`: The removed text. Pass an empty string for newly added passages.
  - `after: string`: The added text. Pass an empty string for deleted passages.
  - `whole?: boolean`: Replaces the text as a single block instead of word by word. Use it for atomic values such as dates.
- `ProposedChange`: plus the props of `<div>`
  - `before: string`: The current passage. Pass an empty string for a newly added passage.
  - `after: string`: The passage proposed by the agent. Pass an empty string for a deleted passage.
  - `reason?: ReactNode`: The agent's explanation or source for proposing the change.
  - `own?: boolean`: Marks a passage edited manually by the user. Exclude it from `onTakeAll` so only its own button can change it.
  - `onTake: () => void`: Called when the proposed change is accepted.
  - `onLeave: () => void`: Called when the proposed change is rejected.
  - `takeLabel?: string`: Overrides the default label of the accept button.
  - `leaveLabel?: string`: Overrides the default label of the reject button.
  - `ownText?: string`: Overrides the default text for the badge on a manually written passage.
  - `children?: ReactNode`: Custom content shown instead of plain text, such as table rows containing `ChangedText`.
- `ChangeSummary`: plus the props of `<div>`
  - `title: string`: The user's request, in their own words.
  - `places: readonly ChangedPlace[]`: The remaining unresolved locations, each with an `id` and a name.
  - `outcome?: string`: The resulting summary, such as an updated total.
  - `onPlace?: (id: string) => void`: Called with the ID of the clicked location to scroll it into view.
  - `onTakeAll?: (() => void) | undefined`: Called when all changes are accepted. Omit it to hide the button when nothing remains to accept in bulk.
  - `onLeaveAll: () => void`: Called when all changes are rejected.
  - `takeAllLabel?: string`: Overrides the default label of the accept-all button.
  - `leaveAllLabel?: string`: Overrides the default label of the reject-all button.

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
