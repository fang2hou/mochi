# proposed-change

Changes an agent proposes in running text. In a `ProposedChanges` (`change-in-text`) each is a quiet mark, and the one in hand lies with its whole passage on one ground, its reason and buttons below; places with one `id` belong together. Keep room in the margin for the signs (`--change-sign-at`), and pass `changeKeys` to `onKeyDown` around text and panel. In a table a `ChangeSlot` below the row takes the reason and the buttons. By itself `ProposedChange` is a card. What acts on all changes stands in `ChangeBar` (`change-bar`) over a text that scrolls and otherwise in `ChangeSummary`, and `ChangeList` names them in a panel.

Not for: changed files (`file-changes`), or permission for an action (`approval`).

```sh
npx @fang2hou/mochi@latest add proposed-change
```

Files: `proposed-change.tsx`, `proposed-change.css`. Comes with: `agent-icons`, `badge`, `button`, `change-context`, `icon`, `kbd`, `locale`, `part`, `press`, `text-difference`, `text-morph`, `tooltip`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ChangedText`: plus the props of `<span>`
  - `before: string`: The removed text. Pass an empty string for newly added passages.
  - `after: string`: The added text. Pass an empty string for deleted passages.
  - `whole?: boolean`: Replaces the text as a single block instead of word by word. Use it for atomic values such as dates.
- `ChangeReason`
  - `own: boolean`: Shows the badge for text written by the user instead of the agent icon.
  - `ownText: string`: The text of that badge.
  - `className?: string`: Adds CSS classes to the root element.
  - `children: ReactNode`: The agent's explanation or source for proposing the change.
- `ProposedChange`: plus the props of `<div>`
  - `id?: string`: Identifies the change for `current` inside `ProposedChanges`. Places that change together share the same ID.
  - `before: string`: The current passage. Pass an empty string for a newly added passage.
  - `after: string`: The passage proposed by the agent. Pass an empty string for a deleted passage.
  - `unit?: ChangeUnit`: The kind of passage, used to label the buttons, such as “Take this sentence”.
  - `reason?: ReactNode`: The agent's explanation or source for proposing the change.
  - `own?: boolean`: Marks a passage edited manually by the user. Exclude it from `onTakeAll` so only its own button can change it.
  - `state?: "open" | "taken" | "left"`: `taken` and `left` show the passage as it was resolved.
  - `working?: boolean`: Indicates that the agent is rewriting the passage. It stays readable but cannot be opened.
  - `onTake: (edited?: string) => void`: Called when the proposed change is accepted, with the user's version if they edited the suggestion.
  - `onLeave: () => void`: Called when the proposed change is rejected.
  - `editable?: boolean`: Lets the user edit the suggestion before accepting it. Only works inside `ProposedChanges`.
  - `onAskAgain?: (why: string) => void`: Called with the user's instructions when they ask for another version. Only works inside `ProposedChanges`.
  - `takeLabel?: string`: Overrides the default label of the accept button.
  - `leaveLabel?: string`: Overrides the default label of the reject button.
  - `ownText?: string`: Overrides the default text for the badge on a manually written passage.
  - `children?: ReactNode`: Custom content shown instead of plain text, such as table rows containing `ChangedText`.
- `ChangeSteps`
  - `places: readonly ChangedPlace[]`: The remaining unresolved locations in text order, each with an `id` and a name.
  - `current: string | undefined`: The ID of the active change.
  - `onCurrentChange: (id: string) => void`: Called with the ID of the previous or next change.
  - `showsKeys: boolean`: Shows the `changeKeys` shortcuts in tooltips.
  - `size?: "small" | "compact"`: Button size, such as `small` or `compact`.
- `ChangeSummary`: plus the props of `<div>`
  - `title: string`: The user's request in their own words, or the number of changes. With `onCurrentChange`, the position of the active change replaces it.
  - `places: readonly ChangedPlace[]`: The remaining unresolved locations in text order, each with an `id` and a name.
  - `form?: "card" | "bar"`: `card` has its own background and border. `bar` uses the background of the surrounding footer or card.
  - `current?: string | undefined`: The ID of the active change.
  - `onCurrentChange?: (id: string) => void`: Called with the ID of the previous or next change. Omit it to hide the navigation buttons.
  - `outcome?: string`: The resulting summary, such as an updated total.
  - `onPlace?: (id: string) => void`: Called with the ID of the clicked location to scroll it into view. A `bar` lists the locations only when this is set.
  - `onTakeAll?: (() => void) | undefined`: Called when all changes are accepted. Omit it to hide the button when nothing remains to accept in bulk.
  - `onLeaveAll: () => void`: Called when all changes are rejected.
  - `showsKeys?: boolean`: Shows the `changeKeys` shortcuts in tooltips.
  - `takeAllLabel?: string`: Overrides the default label of the accept-all button.
  - `leaveAllLabel?: string`: Overrides the default label of the reject-all button.
- `ChangeList`: plus the props of `<ul>`
  - `changes: readonly ListedChange[]`: All changes in text order, including resolved ones.
  - `current?: string | undefined`: The ID of the active change.
  - `lit?: string | undefined`: The ID of the highlighted change, such as the one hovered in the text.
  - `onPlace: (id: string) => void`: Called with the ID of the clicked open change.
  - `onPoint?: (id: string | undefined) => void`: Called with the ID of the change under the pointer, or `undefined` when the pointer leaves.
  - `onUndo?: (id: string) => void`: Called with the ID of a resolved change to reopen it. Omit it to hide the button.

Also exports: `useChangeText`, `changeSigns`, `useChangeNames({ before, after, unit, takeLabel, leaveLabel, }: Pick< ProposedChangeProps, "before" | "after" | "unit" | "takeLabel" | "leaveLabel" >)`.

## Types

- `ChangeUnit`: `"word" | "sentence" | "paragraph" | "heading" | "value"`
- `ChangedPlace`: `{ id: string; label: string }`
- `ListedChange`: `{ kind?: "both" | "gone" | "new"; state?: "open" | "taken" | "left"; own?: boolean; id: string; label: string }`

## Sample

```tsx
import { ChangedText } from "./proposed-change";

<ChangedText
  before="The workshop meets Tuesday at 9:00 AM in Room 4."
  after="The workshop meets Thursday at 9:00 AM in Room 4."
/>;
```
