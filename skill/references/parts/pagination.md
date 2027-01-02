# pagination

Pages of a long list, with previous and next. The row keeps its width while paging, and switches to a short form (`3 / 20`) where the numbers do not fit. `link` renders pages as anchors.

Not for: a few views (`tabs`), or a table that brings its own (`data-table`).

```sh
npx @fang2hou/mochi@latest add pagination
```

Files: `pagination.tsx`, `pagination.css`. Comes with: `button`, `icon`, `page-slots`, `part`, `press`, `segmented`, `selection-indicator`, `text-morph`, `together`, `toggle-icon`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `Pagination`: plus the props of `<nav>`
  - `page: number`: The page that is shown, counted from 1.
  - `pageCount: number`: How many pages there are.
  - `onPageChange?: (page: number) => void`: Called with the number of the page that was pressed.
  - `form?: PaginationForm`: `full` shows the numbers, `short` only the current page of how many, and `auto` chooses by the room.
  - `size?: "regular" | "compact"`: `compact` for the foot of a table or a panel, `regular` for that of a page.
  - `siblings?: number`: How many numbers stand on either side of the current page.
  - `link?: (page: number) => ReactElement`: Draws a page as a link, such as `(page) => <a href={"?page=" + page} />`.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `previousLabel?: string`: Your own words for the button to the page before.
  - `nextLabel?: string`: Your own words for the button to the next page.

## Types

- `PaginationForm`: `"auto" | "full" | "short"`

## Sample

```tsx
<Pagination page={page} pageCount={24} onPageChange={setPage} />
```
