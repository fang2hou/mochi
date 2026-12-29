# popover

Anchored popup for filters, details, or two to three fields. Without a trigger, control `open` and pass `anchor` (an element or text selection) to `PopoverContent`.

Not for: commands (`menu`), or hover hints (`tooltip`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz popover
```

Files: `popover.tsx`, `popover.css`. Comes with: `floating-placement`, `part`, `portal-host`, `presence`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Popover`: `disablePointerDismissal?: boolean`; plus the props of Base UI `Popover.Root`
  - `disablePointerDismissal`: A press outside does not close it, so what was typed is not lost.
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
