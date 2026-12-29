# scroll-area

Scroll container with edge fades and custom scrollbar.

Not for: dialog bodies (`DialogScroll`), or menus and selects, which scroll on their own.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz scroll-area
```

Files: `scroll-area.tsx`, `scroll-area.css`. Comes with: `part`, `scroll-fade`, `together`, `use-joined-ref`.

## Components

- `ScrollArea`: `viewportRef?: Ref<HTMLDivElement>`, `viewportClassName?: string`, `viewportProps?: HTMLAttributes<HTMLDivElement>`, `header?: ReactNode`, `horizontal?: boolean`, `children: ReactNode`; plus the props of `<div>`
  - `header`: Lies above the content and outside what scrolls vertically, so a bounce at either end leaves it in place.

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
