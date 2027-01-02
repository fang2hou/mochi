# popover

Anchored popup for filters, details, or two to three fields. Without a trigger, control `open` and pass `anchor` (an element or text selection) to `PopoverContent`.

Not for: commands (`menu`), or hover hints (`tooltip`).

```sh
npx @fang2hou/mochi@latest add popover
```

Files: `popover.tsx`, `popover.css`. Comes with: `floating-placement`, `part`, `portal-host`, `presence`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Popover](https://base-ui.com/react/components/popover).

## Components

- `Popover`: plus the props of Base UI [`Popover.Root`](https://base-ui.com/react/components/popover#root)
  - `disablePointerDismissal?: boolean`: Prevents outside clicks from closing the popover so typed input is not lost.
  - `open?: boolean`, from Base UI: Whether the popover is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the popover is initially open.
  - `modal?: boolean | "trap-focus"`, from Base UI: Determines if the popover enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Popover.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the popover is opened or closed.
- `PopoverTrigger`: plus the props of Base UI [`Popover.Trigger`](https://base-ui.com/react/components/popover#trigger)
- `PopoverContent`: plus the props of Base UI [`Popover.Popup`](https://base-ui.com/react/components/popover#popup)
  - `className?: string`: Adds CSS classes to the root element.
  - `side?: "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start"`: Preferred side of the trigger to open on, flipping automatically when space is insufficient.
  - `align?: "start" | "center" | "end"`: Alignment along the trigger edge, or centered.
  - `sideOffset?: number | OffsetFunction`: Gap between the trigger and popup, in pixels.
  - `alignOffset?: number | OffsetFunction`: Shifts the popup along the alignment axis, in pixels.
  - `anchor?: Element | null | VirtualElement | React.RefObject<Element | null> | () => Element`: Custom positioning target overriding the trigger, accepting an element, ref, virtual element, or getter.
  - `collisionPadding?: Padding`: Minimum clearance from the collision boundary edges, in pixels.
  - `collisionBoundary?: "clipping-ancestors" | Element | Element[] | Rect`: Clipping container that constrains popup placement. Defaults to the scrolling or viewport clipping ancestor.
  - `collisionAvoidance?: SideFlipMode | SideShiftMode`: Overflow strategy when space runs out: `flip` to the opposite side, `shift` along the edge, or `none`.
  - `sticky?: boolean`: Keeps the popup visible in the viewport even after its trigger scrolls out of view.
  - `lockSide?: boolean`: Locks the popover to its initial placement side. Use it when content height changes dynamically while open.
  - `positionerClassName?: string`: Adds CSS classes to the outer positioning wrapper element.
  - `container?: PortalContainer`: The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`.
  - `keepMounted?: boolean`: Keeps the content mounted in the DOM while closed so typed input is preserved.
  - `padded?: boolean`: Adds inner padding for text and form controls. By default, items span nearly edge-to-edge like a menu.
- `PopoverTitle`: plus the props of Base UI [`Popover.Title`](https://base-ui.com/react/components/popover#title)
  - `className?: string`: Adds CSS classes to the root element.
- `PopoverDescription`: plus the props of Base UI [`Popover.Description`](https://base-ui.com/react/components/popover#description)
  - `className?: string`: Adds CSS classes to the root element.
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
