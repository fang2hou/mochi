# scroll-area

Scroll container with edge fades and custom scrollbar. `horizontal` for what is wider than its room. Add `wheelSideways` where the strip is what one wants to move (chips, cards, pictures), so an ordinary wheel moves it too; leave it off for wide content one reads past, such as code and tables. `carousel`, `tabs` and `segmented-control` have it on.

Not for: dialog bodies (`DialogScroll`), or menus and selects, which scroll on their own.

```sh
npx @fang2hou/mochi@latest add scroll-area
```

Files: `scroll-area.tsx`, `scroll-area.css`. Comes with: `part`, `scroll-fade`, `together`, `use-joined-ref`, `use-sideways-wheel`.

## Components

- `ScrollArea`: `viewportRef?: Ref<HTMLDivElement>`, `viewportClassName?: string`, `viewportProps?: HTMLAttributes<HTMLDivElement>`, `header?: ReactNode`, `horizontal?: boolean`, `wheelSideways?: boolean`, `children: ReactNode`; plus the props of `<div>`
  - `header`: Lies above the content and outside what scrolls vertically, so a bounce at either end leaves it in place.
  - `wheelSideways`: With `horizontal`: an ordinary wheel, which only goes up and down, moves it sideways. For a strip one wants to move, such as chips or cards, and not for wide content in a page one reads past, such as code or a table.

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
