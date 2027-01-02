# list

Interactive rows that open an item, with status and actions. A badge is the `status` of `ListText`: it goes below the words where there is no room beside them. A short text such as a time is its `meta`: it stands at the end of the line of the title, and running text below takes the whole width. `unread` on a `ListRow` puts a dot at the end of the first line of its `ListText`, before the time, which is announced too and fades once it is false. In a narrow panel, `lines={1}` on `ListText` keeps title and description on one line each.

Not for: metrics to compare (`table`), or rows in a card that are not pressed themselves and only hold a button (a plain row at the edge of the card).

```sh
npx @fang2hou/mochi@latest add list
```

Files: `list.tsx`, `list.css`. Comes with: `column-layout`, `icon`, `list-highlight`, `part`, `press`, `rest-unseen`, `text-lines`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `List`: plus the props of `<ul>`
  - `divided?: boolean`: Separates rows with hairline dividers instead of spacing. Use it for long lists of records.
  - `size?: "regular" | "compact"`: `compact` for single-line rows in side panels; `regular` for rows with a title and description.
  - `highlight?: boolean`: Animates a sliding selection background across rows for app navigation; leave 4 px of horizontal clearance.
  - `columns?: string`: Shared column track definition as `grid-template-columns`. The first flexible track holds the title, and trailing columns wrap underneath first.
  - `actions?: number`: Number of trailing icon button slots reserved on every row to keep alignment consistent.
  - `arrow?: boolean`: Appends a trailing chevron to every row. Use it for rows that navigate or open details.
- `ListHeader`: plus the props of `<div>`
  - `columns?: string`: Shared column track definition as `grid-template-columns`. The first flexible track holds the title, and trailing columns wrap underneath first.
  - `actions?: number`: Number of trailing icon button slots reserved on every row to keep alignment consistent.
  - `arrow?: boolean`: Appends a trailing chevron to every row. Use it for rows that navigate or open details.
- `ListItem`: plus the props of `<li>`
  - `leaving?: boolean`: Triggers the collapse exit animation on a removed row; unmount it after `listLeaveMs`.
- `ListRow`: plus the props of `<button>` and `render`
  - `selected?: boolean`: Marks the row as currently open or selected.
  - `busy?: boolean`: Indicates that the row's content is loading or in progress.
  - `unread?: boolean`: Shows an unread dot at the end of the first line, before the time. It fades out when set to `false`.
- `ListRowActions`: plus the props of `<div>` and `render`
  - `always?: boolean`: Keeps row action buttons always visible instead of revealing them only on hover or focus.
- `ListText`: plus the props of `<span>`
  - `title: ReactNode`: The primary label of the row.
  - `description?: ReactNode`: Secondary muted text shown below the title.
  - `count?: ReactNode`: Pending count badge, collapsing into a dot inside a narrow rail.
  - `meta?: ReactNode`: Short metadata at the end of the first line, such as a timestamp.
  - `status?: ReactNode`: Trailing status badge that wraps below the text when horizontal space runs out.
  - `lines?: TextLines`: Maximum lines for the title and description before truncating with an ellipsis and tooltip, or `free` for no limit.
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
