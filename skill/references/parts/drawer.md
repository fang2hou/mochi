# drawer

Edge panel for details or lists while keeping page context; a bottom sheet on mobile.

Not for: prompts (`alert-dialog`) or short tasks (`dialog`).

```sh
npx @fang2hou/mochi@latest add drawer
```

Files: `drawer.tsx`, `drawer.css`. Comes with: `button`, `drawer-pull`, `icon`, `part`, `portal-host`, `scroll-area`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Drawer](https://base-ui.com/react/components/drawer).

## Components

- `Drawer`: plus the props of Base UI [`Drawer.Root`](https://base-ui.com/react/components/drawer#root)
  - `side?: DrawerSide`: The edge it comes from and is swiped back to; `bottom` is the sheet of a phone.
  - `children?: ReactNode`: The trigger and the `DrawerContent`.
  - `open?: boolean`, from Base UI: Whether the drawer is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the drawer is initially open.
  - `modal?: boolean | "trap-focus"`, from Base UI: Determines if the drawer enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Drawer.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the drawer is opened or closed.
- `DrawerTrigger`: plus the props of Base UI [`Drawer.Trigger`](https://base-ui.com/react/components/drawer#trigger)
- `DrawerContent`: plus the props of Base UI [`Drawer.Popup`](https://base-ui.com/react/components/drawer#popup)
  - `className?: string`: Adds classes to its outermost element.
  - `size?: DrawerSize`: `large` for a record with its form or a table: 640 px wide at the side instead of 420, 960 as a sheet instead of 640.
  - `container?: PortalContainer`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.
  - `backdropClassName?: string`: Adds classes to the layer that dims the page behind it.
- `DrawerHeader`: plus the props of `<header>`
- `DrawerTitle`: plus the props of Base UI [`Drawer.Title`](https://base-ui.com/react/components/drawer#title)
  - `className?: string`: Adds classes to its outermost element.
- `DrawerDescription`: plus the props of Base UI [`Drawer.Description`](https://base-ui.com/react/components/drawer#description)
  - `className?: string`: Adds classes to its outermost element.
- `DrawerBody`: plus the props of `<div>`
- `DrawerFooter`: plus the props of `<footer>`
- `DrawerClose`: plus the props of Base UI [`Drawer.Close`](https://base-ui.com/react/components/drawer#close)
  - `className?: string`: Adds classes to its outermost element.
  - `label?: string`: The name of the button that closes it, for a screen reader. With `render` the button and its text are yours.

## Types

- `DrawerSide`: `PullSide`
- `PullSide`: `"right" | "left" | "bottom" | "top"`
- `DrawerSize`: `"regular" | "large"`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { Button } from "./button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";

<Drawer>
  <DrawerTrigger render={<Button tone="secondary" />}>
    Notifications
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Notifications</DrawerTitle>
      <DrawerDescription>
        Nothing new. Notifications will show up here.
      </DrawerDescription>
      <DrawerClose />
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose render={<Button tone="ghost" />}>Close</DrawerClose>
      <Button tone="primary">Open settings</Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>;
```
