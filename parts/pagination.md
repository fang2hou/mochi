# pagination

Pages of a long list, with previous and next. The row keeps its width while paging, and switches to a short form (`3 / 20`) where the numbers do not fit. `link` renders pages as anchors.

Not for: a few views (`tabs`), or a table that brings its own (`data-table`).

```sh
npx @fang2hou/mochi@latest add pagination
```

Files: `pagination.tsx`, `pagination.css`. Comes with: `button`, `icon`, `page-slots`, `part`, `press`, `segmented`, `selection-indicator`, `text-morph`, `together`, `toggle-icon`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `Pagination`: plus the props of `<nav>`
  - `page: number`: The current 1-based page number.
  - `pageCount: number`: The total number of pages.
  - `onPageChange?: (page: number) => void`: Called with the 1-based page number when a page is selected.
  - `form?: PaginationForm`: `full` shows page numbers, `short` shows current-of-total text, and `auto` switches based on available width.
  - `size?: "regular" | "compact"`: `compact` for table or panel footers; `regular` for full-page pagination.
  - `siblings?: number`: Number of sibling page buttons shown on each side of the current page.
  - `link?: (page: number) => ReactElement`: Renders each page button as a link element, such as `(page) => <a href={"?page=" + page} />`.
  - `label?: string`: Overrides the default accessible name.
  - `previousLabel?: string`: Overrides the default label of the previous page button.
  - `nextLabel?: string`: Overrides the default label of the next page button.

## Types

- `PaginationForm`: `"auto" | "full" | "short"`

## Sample

```tsx
<Pagination page={page} pageCount={24} onPageChange={setPage} />
```
