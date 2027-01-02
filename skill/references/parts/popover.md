# popover

Anchored popup for filters, details, or two to three fields. Without a trigger, control `open` and pass `anchor` (an element or text selection) to `PopoverContent`.

Not for: commands (`menu`), or hover hints (`tooltip`).

```sh
npx @fang2hou/mochi@latest add popover
```

Files: `popover.tsx`, `popover.css`. Comes with: `floating-placement`, `part`, `portal-host`, `presence`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Popover](https://base-ui.com/react/components/popover).

## Components

- `Popover`: plus the props of Base UI [`Popover.Root`](https://base-ui.com/react/components/popover#root)
  - `disablePointerDismissal?: boolean`: Keeps it open when something outside is pressed, so that what was typed is not lost.
  - `open?: boolean`, from Base UI: Whether the popover is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the popover is initially open.
  - `modal?: boolean | "trap-focus"`, from Base UI: Determines if the popover enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Popover.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the popover is opened or closed.
- `PopoverTrigger`: plus the props of Base UI [`Popover.Trigger`](https://base-ui.com/react/components/popover#trigger)
- `PopoverContent`: plus the props of Base UI [`Popover.Popup`](https://base-ui.com/react/components/popover#popup)
  - `className?: string`: Adds classes to its outermost element.
  - `side?: "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start"`: The side it opens on. Where it has no room there, it takes the other one.
  - `align?: "start" | "center" | "end"`: The edge of the trigger it lines up with, or its middle.
  - `sideOffset?: number | OffsetFunction`: The distance to the trigger, in pixels.
  - `alignOffset?: number | OffsetFunction`: Moves it along the edge of the trigger, in pixels.
  - `anchor?: Element | null | VirtualElement | React.RefObject<Element | null> | () => Element`: What it hangs on instead of the trigger: an element, its ref or a place such as one in a text.
  - `collisionPadding?: Padding`: The room it keeps to the edge of the window, in pixels.
  - `collisionBoundary?: Boundary`: The area it stays in, such as an element. Without it that is what cuts it off, mostly the window.
  - `collisionAvoidance?: CollisionAvoidance`: What it does without room on its side: `flip` to the other side, `shift` along the edge, or `none`.
  - `sticky?: boolean`: Keeps it in view once the trigger has been scrolled away.
  - `lockSide?: boolean`: Keeps it on the side it opened on, for a panel whose height changes while it is open.
  - `positionerClassName?: string`: Adds classes to the element that places it on the page.
  - `container?: PortalContainer`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.
  - `keepMounted?: boolean`: Keeps the content in the page while it is closed, so that what was typed stays.
  - `padded?: boolean`: Gives it room for text and fields. Without it rows reach almost to the edge, as in a menu.
- `PopoverTitle`: plus the props of Base UI [`Popover.Title`](https://base-ui.com/react/components/popover#title)
  - `className?: string`: Adds classes to its outermost element.
- `PopoverDescription`: plus the props of Base UI [`Popover.Description`](https://base-ui.com/react/components/popover#description)
  - `className?: string`: Adds classes to its outermost element.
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
