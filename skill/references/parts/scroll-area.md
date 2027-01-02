# scroll-area

Scroll container with edge fades and custom scrollbar. `horizontal` for what is wider than its room. Add `wheelSideways` where the strip is what one wants to move (chips, cards, pictures), so an ordinary wheel moves it too; leave it off for wide content one reads past, such as code and tables. `carousel`, `tabs` and `segmented-control` have it on.

Not for: dialog bodies (`DialogScroll`), or menus and selects, which scroll on their own.

```sh
npx @fang2hou/mochi@latest add scroll-area
```

Files: `scroll-area.tsx`, `scroll-area.css`. Comes with: `part`, `scroll-fade`, `together`, `use-joined-ref`, `use-sideways-wheel`.

## Components

- `ScrollArea`: plus the props of `<div>`
  - `viewportRef?: Ref<HTMLDivElement>`: Leads to the element that scrolls, such as to move it from outside.
  - `viewportClassName?: string`: Adds classes to the element that scrolls.
  - `viewportProps?: HTMLAttributes<HTMLDivElement>`: Further props for the element that scrolls, such as `onScroll`.
  - `header?: ReactNode`: Stays above the content while that scrolls down, and goes along sideways, such as the head of a table.
  - `horizontal?: boolean`: Lets the content scroll sideways too.
  - `wheelSideways?: boolean`: With `horizontal`, lets an ordinary wheel move it sideways. For a strip such as chips or cards, not for code or a table one reads past.
  - `children: ReactNode`: The content that scrolls.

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
