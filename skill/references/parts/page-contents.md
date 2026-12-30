# page-contents

The table of contents of a long page, marking the heading being read. It stays in view, and becomes one line that opens the list in windows narrower than `breakpoint`.

Not for: navigation between pages (`sidebar`), or views of one page (`tabs`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz page-contents
```

Files: `page-contents.tsx`, `page-contents.css`. Comes with: `floating-placement`, `glide`, `icon`, `list-highlight`, `part`, `popover`, `press`, `reveal-row`, `scroll-area`, `text-morph`, `together`, `ui-text`, `use-joined-ref`, `use-narrow`, `use-reading`. npm: `lucide-react@^1.91.0`.

## Components

- `PageContents`: `items: readonly PageContentsItem[]`, `label?: string`, `breakpoint?: number`; plus the props of `<nav>`
  - `items`: The headings of the page, from the top down.
  - `label`: The name of the list, seen above it.
  - `breakpoint`: In windows narrower than this, in pixels, it is one line with the heading being read, which opens the list; 0 keeps the list at every width.

## Types

- `PageContentsItem`: `{ label: string; level?: 1 | 2 | 3; id: string; href?: string | undefined }`

## Sample

```tsx
import { PageContents } from "./page-contents";

<PageContents
  breakpoint={600}
  style={{ flex: "1 1 160px", maxHeight: 320 }}
  items={[
    { id: "before", label: "Before you travel" },
    { id: "booking", label: "Booking" },
    { id: "trains", label: "Trains", level: 2 },
    { id: "hotels", label: "Hotels", level: 2 },
    { id: "receipts", label: "Receipts" },
    { id: "allowance", label: "Daily allowance" },
    { id: "questions", label: "Questions" },
  ]}
/>;
```
