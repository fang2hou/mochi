# popover

Anchored popup for filters, details, or two to three fields.

Not for: commands (`menu`), or hover hints (`tooltip`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz popover
```

Files: `popover.tsx`, `popover.css`. Comes with: `floating-placement`, `part`, `portal-host`, `presence`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Popover`: plus the props of Base UI `Popover.Root`
- `PopoverTrigger`: plus the props of Base UI `Popover.Trigger`
- `PopoverContent`: `className?: string`, `lockSide?: boolean`, `positionerClassName?: string`, `container?: PortalContainer`, `keepMounted?: boolean`, `padded?: boolean`; plus the props of Base UI `Popover.Popup`, `anchor`, `side`, `align`, `sideOffset`, `alignOffset`, `collisionAvoidance`, `collisionBoundary`, `collisionPadding`, `sticky`
  - `lockSide`: For a panel whose height changes while it is open: it stays on the side it opened on.
  - `padded`: Room for text and fields; without it the popup hugs rows 4 px in, like a menu.
- `PopoverTitle`: `className?: string`; plus the props of Base UI `Popover.Title`
- `PopoverDescription`: `className?: string`; plus the props of Base UI `Popover.Description`
- `PopoverClose`: plus the props of Base UI `Popover.Close`

## Types

- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { Button } from "./button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./popover";

<Popover>
  <PopoverTrigger render={<Button tone="secondary" />}>
    Notifications
  </PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Notifications</PopoverTitle>
    <PopoverDescription>
      Two new sets of meeting notes are ready.
    </PopoverDescription>
  </PopoverContent>
</Popover>;
```
