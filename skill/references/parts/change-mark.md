# change-mark

A change as a mark in the text, with its sign in the margin and the card that opens under it; used by `change-in-text`.

```sh
npx @fang2hou/mochi@latest add change-mark
```

Files: `change-mark.tsx`, `change-mark.css`. Comes with: `button`, `change-context`, `content-transition`, `icon`, `input`, `is-composing`, `kbd`, `marked-text`, `part`, `presence`, `proposed-change`, `rest-unseen`, `textarea`, `tooltip`. npm: `lucide-react@^1.91.0`.

## Components

- `ChangeMark`: plus the props of `<div>`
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

Also exports: `blockOf`, `wordsAround(mark: HTMLElement)`.
