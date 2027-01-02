# list

Interactive rows that open an item, with status and actions. A badge is the `status` of `ListText`: it goes below the words where there is no room beside them. A short text such as a time is its `meta`: it stands at the end of the line of the title, and running text below takes the whole width. `unread` on a `ListRow` puts a dot at the end of the first line of its `ListText`, before the time, which is announced too and fades once it is false. In a narrow panel, `lines={1}` on `ListText` keeps title and description on one line each.

Not for: metrics to compare (`table`), or rows in a card that are not pressed themselves and only hold a button (a plain row at the edge of the card).

```sh
npx @fang2hou/mochi@latest add list
```

Files: `list.tsx`, `list.css`. Comes with: `column-layout`, `icon`, `list-highlight`, `part`, `press`, `rest-unseen`, `text-lines`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `List`: plus the props of `<ul>`
  - `divided?: boolean`: Draws lines between the rows, for long lists of records, instead of a small gap.
  - `size?: "regular" | "compact"`: `compact` for rows of one line in a panel, `regular` for rows with a title and a description.
  - `highlight?: boolean`: Lets a ground slide to the chosen row, for the places of an app. Keep 4 px free at both sides.
  - `columns?: string`: The columns all rows share, as `grid-template-columns`. The first that stretches is the title; the last ones go below it first.
  - `actions?: number`: How many icon buttons a row can show at its end. Their room is kept free in every row.
  - `arrow?: boolean`: Ends every row in an arrow, for rows that open something.
- `ListHeader`: plus the props of `<div>`
  - `columns?: string`: The columns all rows share, as `grid-template-columns`. The first that stretches is the title; the last ones go below it first.
  - `actions?: number`: How many icon buttons a row can show at its end. Their room is kept free in every row.
  - `arrow?: boolean`: Ends every row in an arrow, for rows that open something.
- `ListItem`: plus the props of `<li>`
  - `leaving?: boolean`: Closes the row that was removed. Take it out of the list after `listLeaveMs`.
- `ListRow`: plus the props of `<button>` and `render`
  - `selected?: boolean`: Marks the row that is open or chosen.
  - `busy?: boolean`: Says that the content of the row is on its way.
  - `unread?: boolean`: Puts a dot at the end of the first line, before the time, of a row nobody has read yet. It fades once this is `false`.
- `ListRowActions`: plus the props of `<div>` and `render`
  - `always?: boolean`: Shows the buttons at all times, and not only while the row is pointed at or has the focus.
- `ListText`: plus the props of `<span>`
  - `title: ReactNode`: The name of the row.
  - `description?: ReactNode`: A second, quieter line below the title.
  - `count?: ReactNode`: How many wait there. In a narrow rail it becomes a dot.
  - `meta?: ReactNode`: A short text at the end of the first line, such as a time.
  - `status?: ReactNode`: A badge at the end of the row. It goes below the words where there is no room beside them.
  - `lines?: TextLines`: How many lines the title and the description may take before they end in an ellipsis, or `free`. A tooltip shows the whole text.
- `ListCell`: plus the props of `<span>`
- `ListLabel`: plus the props of `<div>`

Also exports: `listLeaveMs`.

## Types

- `TextLines`: `number | "free"`

## Sample

```tsx
import { List, ListItem, ListRow, ListText } from "./list";

<List style={{ width: 320 }}>
  <ListItem>
    <ListRow>
      <ListText title="Maya Reed" description="Planning" />
    </ListRow>
  </ListItem>
  <ListItem>
    <ListRow>
      <ListText title="Owen Clarke" description="Engineering" />
    </ListRow>
  </ListItem>
  <ListItem>
    <ListRow>
      <ListText title="Ines Duarte" description="Communications" />
    </ListRow>
  </ListItem>
</List>;
```
