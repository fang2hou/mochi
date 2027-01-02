# scroll-area

Scroll container with edge fades and custom scrollbar. `horizontal` for what is wider than its room. Add `wheelSideways` where the strip is what one wants to move (chips, cards, pictures), so an ordinary wheel moves it too; leave it off for wide content one reads past, such as code and tables. `carousel`, `tabs` and `segmented-control` have it on.

Not for: dialog bodies (`DialogScroll`), or menus and selects, which scroll on their own.

```sh
npx @fang2hou/mochi@latest add scroll-area
```

Files: `scroll-area.tsx`, `scroll-area.css`. Comes with: `part`, `scroll-fade`, `together`, `use-joined-ref`, `use-sideways-wheel`.

## Components

- `ScrollArea`: plus the props of `<div>`
  - `viewportRef?: Ref<HTMLDivElement>`: Ref to the scrolling viewport element, for example to scroll it programmatically.
  - `viewportClassName?: string`: CSS classes added to the scrolling viewport element.
  - `viewportProps?: HTMLAttributes<HTMLDivElement>`: Additional props passed to the scrolling viewport element, such as `onScroll`.
  - `header?: ReactNode`: Sticky header that stays pinned vertically while scrolling horizontally with the content, such as a table header.
  - `horizontal?: boolean`: Enables horizontal scrolling in addition to vertical scrolling.
  - `wheelSideways?: boolean`: Translates vertical mouse-wheel scrolling into horizontal movement when `horizontal` is enabled. Use it for chip or card strips, not code blocks or tables.
  - `foot?: ReactNode`: Controls that float over the lower edge while the content scrolls on behind them, such as an `ActionBar`. The content ends clear above them.
  - `children: ReactNode`: The scrollable content.

## Sample

```tsx
import { Badge } from "./badge";
import { ScrollArea } from "./scroll-area";

<ScrollArea horizontal>
  <div
    style={{
      display: "flex",
      gap: "var(--group-gap)",
      width: "max-content",
    }}
  >
    <Badge>Order management system</Badge>
    <Badge>Store app redesign</Badge>
    <Badge>Intranet migration</Badge>
    <Badge>Analytics platform</Badge>
    <Badge>Booking site localization</Badge>
    <Badge>Time tracking audit</Badge>
    <Badge>Paperless invoicing</Badge>
    <Badge>Automated inventory sync</Badge>
  </div>
</ScrollArea>;
```
