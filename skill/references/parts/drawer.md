# drawer

Edge panel for details or lists while keeping page context; a bottom sheet on mobile.

Not for: prompts (`alert-dialog`) or short tasks (`dialog`).

```sh
npx @fang2hou/mochi@latest add drawer
```

Files: `drawer.tsx`, `drawer.css`. Comes with: `button`, `drawer-pull`, `icon`, `part`, `portal-host`, `scroll-area`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Drawer](https://base-ui.com/react/components/drawer).

## Components

- `Drawer`: `side?: DrawerSide`, `children?: ReactNode`; plus the props of Base UI [`Drawer.Root`](https://base-ui.com/react/components/drawer#root)
  - `side`: The edge it comes from and is swiped back to; "bottom" is the sheet.
  - `open?: boolean`, from Base UI: Whether the drawer is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the drawer is initially open.
  - `modal?: boolean | "trap-focus"`, from Base UI: Determines if the drawer enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Drawer.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the drawer is opened or closed.
- `DrawerTrigger`: plus the props of Base UI [`Drawer.Trigger`](https://base-ui.com/react/components/drawer#trigger)
- `DrawerContent`: `className?: string`, `size?: DrawerSize`, `container?: PortalContainer`, `backdropClassName?: string`; plus the props of Base UI [`Drawer.Popup`](https://base-ui.com/react/components/drawer#popup)
  - `size`: `large` for a record with its form or a table; at the side 640 px instead of 420, as a sheet 960 instead of 640.
- `DrawerHeader`: plus the props of `<header>`
- `DrawerTitle`: `className?: string`; plus the props of Base UI [`Drawer.Title`](https://base-ui.com/react/components/drawer#title)
- `DrawerDescription`: `className?: string`; plus the props of Base UI [`Drawer.Description`](https://base-ui.com/react/components/drawer#description)
- `DrawerBody`: plus the props of `<div>`
- `DrawerFooter`: plus the props of `<footer>`
- `DrawerClose`: `className?: string`, `label?: string`; plus the props of Base UI [`Drawer.Close`](https://base-ui.com/react/components/drawer#close)
  - `label`: The name of the icon button; with `render` the button is yours and so is its text.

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
