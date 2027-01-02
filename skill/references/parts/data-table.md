# data-table

Records with sorting (rows glide to their new places), search, row selection with an action bar, column visibility and widths, pages, and a sticky header via `maxHeight`; each is off until its prop turns it on. Below `cardsBelow` (560 px), rows become cards titled by the `primary` column. Without `rowCount` it sorts, searches, and pages `data` itself; with `rowCount` it shows `data` as given and only reports changes, so a server or another table engine can drive it.

Not for: a short static table (`table`), or rows that open something (`list`).

```sh
npx @fang2hou/mochi@latest add data-table
```

Files: `data-table.tsx`, `data-table.css`. Comes with: `action-bar`, `button`, `checkbox`, `content-transition`, `data-rows`, `glide`, `icon`, `line-hand`, `menu`, `page-slots`, `pagination`, `panel-line`, `part`, `press`, `scroll-area`, `search-field`, `skeleton`, `skeleton-shape`, `table`, `together`, `ui-text`, `use-joined-ref`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `DataTable`: plus the props of `<div>`
  - `columns: readonly DataTableColumn<Row>[]`: The columns in their order, each with its key, its head and how its cells are drawn and sorted.
  - `data: readonly Row[]`: The rows. With `rowCount` they are only those of the page that is shown.
  - `getRowId?: (row: Row) => string`: Gives the id of a row, for choosing and for React. Without it a row is known by its `id`.
  - `searchable?: boolean`: Shows a search field over the table.
  - `selectable?: boolean`: Puts a box before each row to choose it. The chosen ones are reported by `onSelectedChange`.
  - `resizable?: boolean`: Lets one draw the columns wider and narrower at their edges.
  - `columnMenu?: boolean`: Shows a menu in which one chooses the columns to see.
  - `pageSize?: number`: How many rows stand on one page. Without it all of them stand on one.
  - `rowCount?: number`: How many rows the server has. The table then shows `data` as it is and only reports sort, query and page.
  - `loading?: boolean`: Shows a skeleton of the rows while the data is on its way.
  - `maxHeight?: number`: The greatest height of the table, in pixels; the rows then scroll below the head.
  - `cardsBelow?: number`: In a place narrower than this, in pixels, each row is a card. With 0 it stays a table.
  - `wheelSideways?: boolean`: Lets an ordinary wheel move it sideways. Off by itself, so that one can scroll past it.
  - `sort?: DataTableSort | null`: The column it is sorted by and the direction, or `null` for the order of `data`.
  - `defaultSort?: DataTableSort`: The column and direction it is sorted by at the beginning.
  - `onSortChange?: (sort: DataTableSort | null) => void`: Called with the column and the direction when the order changes, or with `null`.
  - `query?: string`: The text in the search field, where the app keeps it.
  - `onQueryChange?: (query: string) => void`: Called with the text whenever the search changes.
  - `page?: number`: The page that is shown, counted from 1, where the app keeps it.
  - `onPageChange?: (page: number) => void`: Called with the number of the page that is to be shown.
  - `selected?: readonly string[]`: The ids of the chosen rows, where the app keeps them.
  - `onSelectedChange?: (selected: readonly string[]) => void`: Called with the ids of all chosen rows when the choice changes.
  - `actions?: ( selected: readonly string[], clear: () => void, ) => ReactNode`: Draws the buttons of the bar that comes while rows are chosen. `clear` takes the choice back.
  - `toolbar?: ReactNode`: Beside the search field, such as another filter.
  - `empty?: ReactNode`: What stands in place of the rows when there are none, such as an `EmptyState`.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Without it that of the reader holds, which a server does not know.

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
