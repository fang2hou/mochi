# popover

Anchored popup for filters, details, or two to three fields. Without a trigger, control `open` and pass `anchor` (an element or text selection) to `PopoverContent`.

Not for: commands (`menu`), or hover hints (`tooltip`).

```sh
npx @fang2hou/mochi@latest add popover
```

Files: `popover.tsx`, `popover.css`. Comes with: `floating-placement`, `part`, `portal-host`, `presence`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Popover](https://base-ui.com/react/components/popover).

## Components

- `Popover`: `disablePointerDismissal?: boolean`; plus the props of Base UI [`Popover.Root`](https://base-ui.com/react/components/popover#root)
  - `disablePointerDismissal`: A press outside does not close it, so what was typed is not lost.
  - `open?: boolean`, from Base UI: Whether the popover is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the popover is initially open.
  - `modal?: boolean | "trap-focus"`, from Base UI: Determines if the popover enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Popover.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the popover is opened or closed.
- `PopoverTrigger`: plus the props of Base UI [`Popover.Trigger`](https://base-ui.com/react/components/popover#trigger)
- `PopoverContent`: `className?: string`, `lockSide?: boolean`, `positionerClassName?: string`, `container?: PortalContainer`, `keepMounted?: boolean`, `padded?: boolean`; plus the props of Base UI [`Popover.Popup`](https://base-ui.com/react/components/popover#popup), `anchor`, `side`, `align`, `sideOffset`, `alignOffset`, `collisionAvoidance`, `collisionBoundary`, `collisionPadding`, `sticky`
  - `lockSide`: For a panel whose height changes while it is open: it stays on the side it opened on.
  - `padded`: Room for text and fields; without it the popup hugs rows 4 px in, like a menu.
- `PopoverTitle`: `className?: string`; plus the props of Base UI [`Popover.Title`](https://base-ui.com/react/components/popover#title)
- `PopoverDescription`: `className?: string`; plus the props of Base UI [`Popover.Description`](https://base-ui.com/react/components/popover#description)
- `PopoverClose`: plus the props of Base UI [`Popover.Close`](https://base-ui.com/react/components/popover#close)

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
