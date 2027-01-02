# change-in-text

`ProposedChanges` around a text with a `ProposedChange` in each place: the words in hand keep their place while a change opens, closes or is exchanged, and the passage they stand in lies on one ground with the reason and the buttons at its foot. With `ChangeSlot` for the foot below a table row, and `changeKeys`.

```sh
npx @fang2hou/mochi@latest add change-in-text
```

Files: `change-in-text.tsx`, `change-in-text.css`. Comes with: `change-context`, `change-mark`, `glide`, `part`, `scroller-of`, `sheet-shape`, `together`, `use-joined-ref`.

## Components

- `ProposedChanges`: plus the props of `<div>`
  - `current?: string | undefined`: The ID of the active change, whose reason and buttons are shown. Multiple places can share the same ID.
  - `onCurrentChange?: (id: string | undefined) => void`: Called with the ID of the clicked change, or `undefined` when it closes.
  - `lit?: string | undefined`: The ID of the highlighted change, such as the one whose list row is hovered.
  - `onPoint?: (id: string | undefined) => void`: Called with the ID of the change under the pointer, or `undefined` when the pointer leaves.
  - `showsKeys?: boolean`: Shows the `changeKeys` shortcuts in tooltips.
- `ChangeSlot`
  - `of: string`: The ID of the change whose reason and buttons open here.
  - `colSpan: number`: Renders the slot as a table row that spans this many columns.
