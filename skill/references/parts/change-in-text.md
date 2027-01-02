# change-in-text

Holds the words in hand in their place while a change opens, closes or is exchanged, and draws the one sheet under them and their card; used by `proposed-change`.

```sh
npx @fang2hou/mochi@latest add change-in-text
```

Files: `change-in-text.tsx`, `change-in-text.css`. Comes with: `glide`, `is-composing`, `part`, `selected-lines`, `sheet-shape`, `thread-path`, `together`, `use-joined-ref`.

## Components

- `ChangesInTextContext`
- `ProposedChanges`: plus the props of `<div>`
  - `current?: string | undefined`: The id of the change in hand, whose reason and buttons are open. Several places may have the same id.
  - `onCurrentChange?: (id: string | undefined) => void`: Called with the id of the change that was pressed, or `undefined` when it is closed.
  - `lit?: string | undefined`: The id of the change that is lit, such as the one whose row in a list is under the pointer.
  - `onPoint?: (id: string | undefined) => void`: Called with the id of the change the pointer rests on, or `undefined` once it has left.
  - `form?: ChangeForm`: `card` leaves the words as they are and shows the new ones below them, `bar` shows both in the text with a small bar under them.
  - `showsKeys?: boolean`: Shows the keys of `changeKeys` in the tooltips.
- `ChangeSlot`
  - `of: string`: The id of the change whose card opens here.
  - `colSpan?: number`: Makes it a row of a table that goes over so many columns.

Also exports: `keysOfChange`, `changeKeys`.

## Types

- `ChangeForm`: `"card" | "bar"`
