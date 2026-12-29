# pagination

Pages of a long list, with previous and next. The row keeps its width while paging, and switches to a short form (`3 / 20`) where the numbers do not fit. `link` renders pages as anchors.

Not for: a few views (`tabs`), or a table that brings its own (`data-table`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz pagination
```

Files: `pagination.tsx`, `pagination.css`. Comes with: `button`, `icon`, `page-slots`, `part`, `press`, `segmented`, `selection-indicator`, `text-morph`, `together`, `toggle-icon`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `Pagination`: `page: number`, `pageCount: number`, `onPageChange?: (page: number) => void`, `form?: PaginationForm`, `size?: "regular" | "compact"`, `siblings?: number`, `link?: (page: number) => ReactElement`, `label?: string`, `previousLabel?: string`, `nextLabel?: string`; plus the props of `<nav>`
  - `page`: From 1 on.
  - `form`: `short` is the current page and their number. `auto` takes it where the numbers do not fit.
  - `siblings`: So many numbers stand on either side of the current page.
  - `link`: Draws a page as a link, such as `(page) => <a href={`?page=${page}`} />`.

## Types

- `PaginationForm`: `"auto" | "full" | "short"`

## Sample

```tsx
<Pagination page={page} pageCount={24} onPageChange={setPage} />
```
