# change-bar

`ChangeBar`, the `foot` of the `ScrollArea` around a text with changes: which one is in hand, the way through them and what is done with all. It floats over the text, opens into the two buttons for all by a press on their sign where there is no room, and goes once all is decided.

```sh
npx @fang2hou/mochi@latest add change-bar
```

Files: `change-bar.tsx`, `change-bar.css`. Comes with: `action-bar`, `button`, `glide`, `icon`, `part`, `presence`, `proposed-change`, `spinner`, `state-sign`, `text-morph`, `together`, `use-narrow`. npm: `lucide-react@^1.91.0`.

## Components

- `ChangeBar`: plus the props of `<div>`
  - `title: string`: The number of changes, such as “8 suggestions”. The position of the active change replaces it.
  - `places: readonly ChangedPlace[]`: The remaining unresolved locations in text order, each with an `id` and a name.
  - `current?: string | undefined`: The ID of the active change.
  - `onCurrentChange: (id: string) => void`: Called with the ID of the previous or next change.
  - `onTakeAll?: (() => void) | undefined`: Called when all changes are accepted. Omit it to disable the button when nothing remains to accept in bulk.
  - `onLeaveAll: () => void`: Called when all changes are rejected.
  - `working?: boolean`: Keeps the bar in place while the agent rewrites the last remaining change.
  - `done?: string`: The sentence shown for a moment once every change is resolved, before the bar disappears.
  - `showsKeys?: boolean`: Shows the `changeKeys` shortcuts in tooltips.
  - `takeAllLabel?: string`: Overrides the default label of the accept-all button.
  - `leaveAllLabel?: string`: Overrides the default label of the reject-all button.

## Types

- `ChangedPlace`: `{ id: string; label: string }`
