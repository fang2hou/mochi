# data-table

Records with sorting (rows glide to their new places), search, row selection with an action bar, column visibility and widths, pages, and a sticky header via `maxHeight`; each is off until its prop turns it on. Below `cardsBelow` (560 px), rows become cards titled by the `primary` column. Without `rowCount` it sorts, searches, and pages `data` itself; with `rowCount` it shows `data` as given and only reports changes, so a server or another table engine can drive it.

Not for: a short static table (`table`), or rows that open something (`list`).

```sh
npx @fang2hou/mochi@latest add data-table
```

Files: `data-table.tsx`, `data-table.css`. Comes with: `action-bar`, `button`, `checkbox`, `content-transition`, `data-rows`, `glide`, `icon`, `line-hand`, `menu`, `page-slots`, `pagination`, `panel-line`, `part`, `press`, `scroll-area`, `search-field`, `skeleton`, `skeleton-shape`, `table`, `together`, `ui-text`, `use-joined-ref`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `DataTable`: plus the props of `<div>`
  - `columns: readonly DataTableColumn<Row>[]`: Ordered column definitions specifying keys, headers, cell renderers, and sort behavior.
  - `data: readonly Row[]`: Row records to display; when `rowCount` is set, contains only the current page slice.
  - `getRowId?: (row: Row) => string`: Extracts a unique row key for selection and React rendering. Defaults to reading `id` on each row.
  - `searchable?: boolean`: Displays a search input above the table.
  - `selectable?: boolean`: Adds selection checkboxes to each row and reports changes via `onSelectedChange`.
  - `resizable?: boolean`: Allows dragging column header borders to resize column widths.
  - `columnMenu?: boolean`: Displays a menu to toggle individual column visibility.
  - `pageSize?: number`: Rows displayed per page. By default, all rows render on a single page.
  - `rowCount?: number`: Total row count on the server, switching the table to manual pagination, sorting, and filtering over `data`.
  - `loading?: boolean`: Shows skeleton rows while data is loading.
  - `maxHeight?: number`: Maximum table height in pixels, scrolling rows vertically beneath a sticky header.
  - `cardsBelow?: number`: Renders each row as a card below this container width, in pixels. Pass 0 to always keep a table.
  - `wheelSideways?: boolean`: Maps vertical mouse wheel scrolling to horizontal movement. Defaults to `false` so vertical page scrolling passes smoothly over it.
  - `sort?: DataTableSort | null`: The controlled sort column and direction, or `null` to keep the order of `data`.
  - `defaultSort?: DataTableSort`: The initial sort column and direction, when uncontrolled.
  - `onSortChange?: (sort: DataTableSort | null) => void`: Called with the column and direction when the sort order changes, or `null` when cleared.
  - `query?: string`: The controlled search query.
  - `onQueryChange?: (query: string) => void`: Called with the search text whenever it changes.
  - `page?: number`: The controlled current page, starting at 1.
  - `onPageChange?: (page: number) => void`: Called with the 1-based page number to show.
  - `selected?: readonly string[]`: The controlled IDs of the selected rows.
  - `onSelectedChange?: (selected: readonly string[]) => void`: Called with the IDs of all selected rows when selection changes.
  - `actions?: ( selected: readonly string[], clear: () => void, ) => ReactNode`: Renders action buttons in the bar shown while rows are selected. Call `clear` to clear the selection.
  - `toolbar?: ReactNode`: Content placed beside the search field, such as an extra filter.
  - `empty?: ReactNode`: Content shown when there are no rows, such as an `EmptyState`.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering.

## Types

- `DataTableColumn`: `{ id: string; header: string; accessorFn?: (row: Row) => DataTableValue; cell?: (row: Row) => ReactNode; numeric?: boolean; primary?: boolean; enableSorting?: boolean; enableHiding?: boolean; size?: number; minSize?: number }`
- `DataTableSort`: `{ id: string; desc: boolean }`

## Sample

```tsx
<DataTable
  columns={[
    { id: "customer", header: "Customer", primary: true },
    { id: "amount", header: "Amount", numeric: true },
  ]}
  data={invoices}
  searchable
  selectable
  pageSize={10}
  actions={(selected, clear) => (
    <Button tone="plain" onClick={() => remind(selected).then(clear)}>
      Remind
    </Button>
  )}
/>
```
