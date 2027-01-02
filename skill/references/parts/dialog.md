# dialog

Modal dialog that blocks the page until completed or closed, with five `size` presets up to near-fullscreen. Pressing outside does not close it, preventing accidental loss of typed input unless `disablePointerDismissal={false}` is set. Escape and the close button always close it unless `locked`.

Not for: confirmations (`alert-dialog`), small panels anchored to a trigger (`popover`), side panels keeping page context (`drawer`), or routable views (a page).

```sh
npx @fang2hou/mochi@latest add dialog
```

Files: `dialog.tsx`, `dialog.css`. Comes with: `button`, `icon`, `part`, `portal-host`, `scroll-area`, `ui-text`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Dialog](https://base-ui.com/react/components/dialog).

## Components

- `Dialog`: `locked?: boolean`; plus the props of Base UI [`Dialog.Root`](https://base-ui.com/react/components/dialog#root)
  - `locked`: Neither Escape nor a close button closes it; only `open` does.
  - `open?: boolean`, from Base UI: Whether the dialog is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the dialog is initially open.
  - `modal?: boolean | "trap-focus"`, from Base UI: Determines if the dialog enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Dialog.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the dialog is opened or closed.
- `DialogTrigger`: plus the props of Base UI [`Dialog.Trigger`](https://base-ui.com/react/components/dialog#trigger)
- `DialogContent`: `className?: string`, `size?: DialogSize`, `fixedHeight?: boolean`, `container?: PortalContainer`, `keepMounted?: boolean`, `backdropClassName?: string`; plus the props of Base UI [`Dialog.Popup`](https://base-ui.com/react/components/dialog#popup)
  - `size`: `small` for a short question, `large` for a form in groups, `wide` for two columns, `full` for work that needs the window. On a phone the last three take the whole screen.
  - `fixedHeight`: Keeps one height whatever it holds, for tabs, steps or a preview that changes. `full` always does.
- `DialogHeader`: `className?: string`; plus the props of `<header>`
- `DialogIcon`: `className?: string`, `tone?: "accent" | "ai" | "danger" | "warning"`; plus the props of `<span>`
- `DialogTitle`: `className?: string`, `size?: "regular" | "large"`; plus the props of Base UI [`Dialog.Title`](https://base-ui.com/react/components/dialog#title)
- `DialogDescription`: `className?: string`; plus the props of Base UI [`Dialog.Description`](https://base-ui.com/react/components/dialog#description)
- `DialogBody`: `className?: string`, `flush?: boolean`, `columns?: string`; plus the props of `<div>`
  - `flush`: Reaches the edges of the dialog, for a table, a picture or columns, which bring their own scroll areas.
  - `columns`: Columns with a line between them, as `grid-template-columns`; one below the other where the dialog is narrow.
- `DialogScroll`: `viewportRef?: Ref<HTMLDivElement>`, `viewportClassName?: string`, `viewportProps?: HTMLAttributes<HTMLDivElement>`, `header?: ReactNode`, `horizontal?: boolean`, `wheelSideways?: boolean`, `children: ReactNode`; plus the props of `<div>`
  - `header`: Lies above the content and outside what scrolls vertically, so a bounce at either end leaves it in place.
  - `wheelSideways`: With `horizontal`: an ordinary wheel, which only goes up and down, moves it sideways. For a strip one wants to move, such as chips or cards, and not for wide content in a page one reads past, such as code or a table.
- `DialogFooter`: `className?: string`; plus the props of `<footer>`
- `DialogClose`: plus the props of Base UI [`Dialog.Close`](https://base-ui.com/react/components/dialog#close)
- `DialogCloseButton`: `className?: string`, `label?: string`, `children?: ReactNode`; plus the props of Base UI [`Dialog.Close`](https://base-ui.com/react/components/dialog#close)

Also exports: `useEasedHeight<Target extends HTMLElement>( ref: Ref<Target> | undefined, ): RefCallback<Target>`.

## Types

- `DialogSize`: `"small" | "regular" | "large" | "wide" | "full"`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { Share2 } from "lucide-react";
import { Button } from "./button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import { Icon } from "./icon";

<Dialog>
  <DialogTrigger render={<Button tone="secondary" />}>
    Share notes
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogIcon>
        <Icon icon={Share2} size={20} />
      </DialogIcon>
      <DialogTitle>Share meeting notes?</DialogTitle>
      <DialogDescription>
        Everyone who attended gets an email with the decisions and follow-ups.
      </DialogDescription>
      <DialogCloseButton />
    </DialogHeader>
    <DialogFooter>
      <DialogClose render={<Button tone="ghost" />}>Cancel</DialogClose>
      <DialogClose
        render={<Button tone="primary" leading={<Icon icon={Share2} />} />}
      >
        Share
      </DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>;
```
