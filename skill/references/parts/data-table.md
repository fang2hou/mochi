# data-table

Records with sorting (rows glide to their new places), search, row selection with an action bar, column visibility and widths, pages, and a sticky header via `maxHeight`; each is off until its prop turns it on. Below `cardsBelow` (560 px), rows become cards titled by the `primary` column. Without `rowCount` it sorts, searches, and pages `data` itself; with `rowCount` it shows `data` as given and only reports changes, so a server or another table engine can drive it.

Not for: a short static table (`table`), or rows that open something (`list`).

```sh
npx @fang2hou/mochi@latest add data-table
```

Files: `data-table.tsx`, `data-table.css`. Comes with: `action-bar`, `button`, `checkbox`, `content-transition`, `data-rows`, `glide`, `icon`, `line-hand`, `menu`, `page-slots`, `pagination`, `panel-line`, `part`, `press`, `scroll-area`, `search-field`, `skeleton`, `skeleton-shape`, `table`, `together`, `ui-text`, `use-joined-ref`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `DataTable`: `columns: readonly DataTableColumn<Row>[]`, `data: readonly Row[]`, `getRowId?: (row: Row) => string`, `searchable?: boolean`, `selectable?: boolean`, `resizable?: boolean`, `columnMenu?: boolean`, `pageSize?: number`, `rowCount?: number`, `loading?: boolean`, `maxHeight?: number`, `cardsBelow?: number`, `wheelSideways?: boolean`, `sort?: DataTableSort | null`, `defaultSort?: DataTableSort`, `onSortChange?: (sort: DataTableSort | null) => void`, `query?: string`, `onQueryChange?: (query: string) => void`, `page?: number`, `onPageChange?: (page: number) => void`, `selected?: readonly string[]`, `onSelectedChange?: (selected: readonly string[]) => void`, `actions?: ( selected: readonly string[], clear: () => void, ) => ReactNode`, `toolbar?: ReactNode`, `empty?: ReactNode`, `timeZone?: string`; plus the props of `<div>`
  - `getRowId`: Without it a row is known by its `id`.
  - `columnMenu`: Lets one choose which columns are shown.
  - `rowCount`: The rows on the server. Then `data` is the page to show as it is, and sort, query and page are only reported.
  - `maxHeight`: The rows scroll below the head.
  - `cardsBelow`: In a place narrower than this each row is a card. With 0 it stays a table.
  - `wheelSideways`: An ordinary wheel, which only goes up and down, moves the columns sideways. Off, for one reads past a table.
  - `actions`: The buttons of the bar that comes while rows are chosen.
  - `toolbar`: Beside the search field, such as another filter.
  - `timeZone`: For the dates in the cells, such as "Asia/Tokyo"; without it the zone of the reader holds, which a server does not know.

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
