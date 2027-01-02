# proposed-change

Changes an agent proposes in running text. In a `ProposedChanges` each is a quiet mark, and the one in hand opens with its reason and buttons under its words; places with one `id` belong together. Keep room in the margin for the signs (`--change-sign-at`), and pass `changeKeys` to `onKeyDown` around text and panel. `ChangeSlot` opens a card below a table row or a heading. By itself `ProposedChange` is a card. What acts on all changes stands in `ChangeSummary`, and `ChangeList` names them in a panel.

Not for: changed files (`file-changes`), or permission for an action (`approval`).

```sh
npx @fang2hou/mochi@latest add proposed-change
```

Files: `proposed-change.tsx`, `proposed-change.css`. Comes with: `agent-icons`, `badge`, `button`, `change-in-text`, `content-transition`, `icon`, `input`, `is-composing`, `kbd`, `locale`, `marked-text`, `part`, `presence`, `press`, `rest-unseen`, `text-difference`, `text-morph`, `textarea`, `tooltip`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ChangedText`: plus the props of `<span>`
  - `before: string`: The words that go. Empty for a passage that is new.
  - `after: string`: The words that come. Empty for a passage that goes.
  - `whole?: boolean`: Exchanges the text as one and not word by word, for a value such as a date.
  - `show?: "both" | "before" | "after"`: `both` versions in one, or only the words `before` or `after`, each with what differs marked.
- `ProposedChange`: plus the props of `<div>`
  - `id?: string`: In a `ProposedChanges`, the name by which `current` finds it. Places that belong together have the same.
  - `before: string`: The passage as it is now. Empty for one that is new.
  - `after: string`: The passage as the agent proposes it. Empty for one that goes.
  - `unit?: ChangeUnit`: What the passage is, so that the buttons name it, as in “Take this sentence”.
  - `reason?: ReactNode`: Why the agent proposes it, or what it follows from.
  - `own?: boolean`: Marks a passage the user has written by hand. Leave it out of `onTakeAll`, so that only its own button changes it.
  - `state?: "open" | "taken" | "left"`: `taken` and `left` show the passage as it was decided.
  - `working?: boolean`: Says that the agent is at work on the passage. It can be read and not be opened.
  - `onTake: (edited?: string) => void`: Called when the change is taken, with the words of the user where they edited the suggestion.
  - `onLeave: () => void`: Called when the change is left.
  - `editable?: boolean`: Lets the user edit the suggestion before taking it. Only in a `ProposedChanges`.
  - `onAskAgain?: (why: string) => void`: Called with what should be different, to ask for another version. Only in a `ProposedChanges`.
  - `takeLabel?: string`: Your own words for the button that takes the change.
  - `leaveLabel?: string`: Your own words for the button that leaves it.
  - `ownText?: string`: Your own words for the badge of a passage written by hand.
  - `children?: ReactNode`: In place of the running text, such as the rows of a table with `ChangedText` in them.
- `ChangeSummary`: plus the props of `<div>`
  - `title: string`: What was asked for, in the words of the user, or how many changes there are.
  - `places: readonly ChangedPlace[]`: The places that are still open, in the order of the text, each with its `id` and its name.
  - `form?: "card" | "bar"`: `card` has a ground of its own, `bar` lies on the ground of the foot or the card it stands in.
  - `current?: string | undefined`: The id of the change in hand.
  - `onCurrentChange?: (id: string) => void`: Called with the id of the change before or after the one in hand. Without it the buttons to them are not there.
  - `outcome?: string`: What it comes to, such as the new sum.
  - `onPlace?: (id: string) => void`: Called with the id of the place that was pressed, to bring it into view. A `bar` names the places only with it.
  - `onTakeAll?: (() => void) | undefined`: Called when all changes are taken. Without it the button is not there, for when nothing is left to take together.
  - `onLeaveAll: () => void`: Called when all changes are left.
  - `showsKeys?: boolean`: Shows the keys of `changeKeys` in the tooltips.
  - `takeAllLabel?: string`: Your own words for the button that takes all changes.
  - `leaveAllLabel?: string`: Your own words for the button that leaves all changes.
- `ChangeList`: plus the props of `<ul>`
  - `changes: readonly ListedChange[]`: All changes in the order of the text, also those that have been decided.
  - `current?: string | undefined`: The id of the change in hand.
  - `lit?: string | undefined`: The id of the change that is lit, such as the one under the pointer in the text.
  - `onPlace: (id: string) => void`: Called with the id of the open change that was pressed.
  - `onPoint?: (id: string | undefined) => void`: Called with the id of the change the pointer rests on, or `undefined` once it has left.
  - `onUndo?: (id: string) => void`: Called with the id of a decided change to open it again. Without it the button is not there.
- `ChangeSlot`
  - `of: string`: The id of the change whose card opens here.
  - `colSpan?: number`: Makes it a row of a table that goes over so many columns.
- `ProposedChanges`: plus the props of `<div>`
  - `current?: string | undefined`: The id of the change in hand, whose reason and buttons are open. Several places may have the same id.
  - `onCurrentChange?: (id: string | undefined) => void`: Called with the id of the change that was pressed, or `undefined` when it is closed.
  - `lit?: string | undefined`: The id of the change that is lit, such as the one whose row in a list is under the pointer.
  - `onPoint?: (id: string | undefined) => void`: Called with the id of the change the pointer rests on, or `undefined` once it has left.
  - `form?: ChangeForm`: `card` leaves the words as they are and shows the new ones below them, `bar` shows both in the text with a small bar under them.
  - `showsKeys?: boolean`: Shows the keys of `changeKeys` in the tooltips.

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
