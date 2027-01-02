# change-in-text

`ProposedChanges` around a text with a `ProposedChange` in each place: the words in hand keep their place while a change opens, closes or is exchanged, and one sheet lies under them and their card. With `ChangeSlot` for the cards below a table row or a heading, and `changeKeys`.

```sh
npx @fang2hou/mochi@latest add change-in-text
```

Files: `change-in-text.tsx`, `change-in-text.css`. Comes with: `change-context`, `change-mark`, `glide`, `part`, `selected-lines`, `sheet-shape`, `together`, `use-joined-ref`.

## Components

- `ProposedChanges`: plus the props of `<div>`
  - `current?: string | undefined`: The id of the change in hand, whose reason and buttons are open. Several places may have the same id.
  - `onCurrentChange?: (id: string | undefined) => void`: Called with the id of the change that was pressed, or `undefined` when it is closed.
  - `lit?: string | undefined`: The id of the change that is lit, such as the one whose row in a list is under the pointer.
  - `onPoint?: (id: string | undefined) => void`: Called with the id of the change the pointer rests on, or `undefined` once it has left.
  - `form?: ChangeForm`: `paragraph` lays one ground under the whole passage, with both versions in the text and the reason and the buttons below it. `card` shows the new words below the old ones, `bar` both in the text with a small bar under them.
  - `showsKeys?: boolean`: Shows the keys of `changeKeys` in the tooltips.
- `ChangeSlot`
  - `of: string`: The id of the change whose card opens here.
  - `colSpan?: number`: Makes it a row of a table that goes over so many columns.

## Types

- `ChangeForm`: `"paragraph" | "card" | "bar"`
