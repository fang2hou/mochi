# change-mark

A change as a mark in the text, with its sign in the margin and the reason and buttons at the foot of its passage; used by `change-in-text`.

```sh
npx @fang2hou/mochi@latest add change-mark
```

Files: `change-mark.tsx`, `change-mark.css`. Comes with: `button`, `change-context`, `content-transition`, `icon`, `input`, `is-composing`, `kbd`, `marked-text`, `part`, `presence`, `proposed-change`, `rest-unseen`, `textarea`, `tooltip`. npm: `lucide-react@^1.91.0`.

## Components

- `ChangeMark`: plus the props of `<div>`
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
- `ChangeCard`
  - `id: string`: The ID of the change whose reason and buttons open here.
  - `seat: string`: The ID of this place, as one change can have several.
  - `after: string`: The passage proposed by the agent. Pass an empty string for a deleted passage.
  - `kind: ChangeKind`: Whether the change adds text (`new`), removes it (`gone`), or replaces it (`both`).
  - `reason: ReactNode`: The agent's explanation or source for proposing the change.
  - `own: boolean`: Shows the badge for text written by the user instead of the agent icon.
  - `ownText: string`: The text of that badge.
  - `editable: boolean`: Lets the user edit the suggestion before accepting it.
  - `onTake: (edited?: string) => void`: Called when the proposed change is accepted, with the user's version if they edited the suggestion.
  - `onLeave: () => void`: Called when the proposed change is rejected.
  - `onAskAgain: ((why: string) => void) | undefined`: Called with the user's instructions when they ask for another version.
  - `take: string`: The label of the accept button.
  - `leave: string`: The label of the reject button.
  - `text: ReturnType<typeof useChangeText>`: The built-in texts of the buttons and fields, from `useChangeText`.
  - `closing: boolean`: Whether the card is on its way out.
  - `inText: Pick<ChangesInText, "showsKeys" | "choose">`: The part of the changes around the card that it needs: whether shortcuts are shown, and how another change is chosen.
  - `isCode?: boolean`: Treats the words as lines of code, which keep their indent and use the font of code.
  - `children?: ReactNode`: What stands at the beginning of the row, such as a choice between two versions.
  - `instead?: ReactNode`: Replaces the tools and buttons while there is nothing to decide, such as for an earlier version.

Also exports: `blockOf`, `listsAround(block: HTMLElement): readonly HTMLElement[]`.

## Types

- `ChangeKind`: `"both" | "gone" | "new"`
- `ChangesInText`: `{ Mark: ComponentType<ProposedChangeProps>; showsKeys: boolean; current: string | undefined; seat: string | undefined; lit: string | undefined; choose: (id: string | undefined, seat?: string) => void; point: (id: string | undefined) => void; slots: ReadonlyMap<string, HTMLElement>; keepSlot: (id: string, slot: HTMLElement | null) => void }`
- `ProposedChangeProps`: `{ id?: string; before: string; after: string; unit?: ChangeUnit; reason?: ReactNode; own?: boolean; state?: "open" | "taken" | "left"; working?: boolean; onTake: (edited?: string) => void; onLeave: () => void; editable?: boolean; onAskAgain?: (why: string) => void; takeLabel?: string; leaveLabel?: string; ownText?: string; children?: ReactNode }`
