# dialog

Modal dialog that blocks the page until completed or closed, with five `size` presets up to near-fullscreen. Pressing outside does not close it, preventing accidental loss of typed input unless `disablePointerDismissal={false}` is set. Escape and the close button always close it unless `locked`.

Not for: confirmations (`alert-dialog`), small panels anchored to a trigger (`popover`), side panels keeping page context (`drawer`), or routable views (a page).

```sh
npx @fang2hou/mochi@latest add dialog
```

Files: `dialog.tsx`, `dialog.css`. Comes with: `button`, `icon`, `part`, `portal-host`, `scroll-area`, `ui-text`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Dialog](https://base-ui.com/react/components/dialog).

## Components

- `Dialog`: plus the props of Base UI [`Dialog.Root`](https://base-ui.com/react/components/dialog#root)
  - `locked?: boolean`: Neither Escape nor a close button closes it, only `open` does. For a step that must be finished.
  - `open?: boolean`, from Base UI: Whether the dialog is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the dialog is initially open.
  - `modal?: boolean | "trap-focus"`, from Base UI: Determines if the dialog enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Dialog.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the dialog is opened or closed.
- `DialogTrigger`: plus the props of Base UI [`Dialog.Trigger`](https://base-ui.com/react/components/dialog#trigger)
- `DialogContent`: plus the props of Base UI [`Dialog.Popup`](https://base-ui.com/react/components/dialog#popup)
  - `className?: string`: Adds classes to its outermost element.
  - `size?: DialogSize`: `small` for a short question, `large` for a long form, `wide` for two columns, `full` for work that needs the window.
  - `fixedHeight?: boolean`: Keeps one height whatever it holds, for tabs, steps or a preview that changes. `full` always does.
  - `container?: PortalContainer`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.
  - `keepMounted?: boolean`: Keeps the content in the page while it is closed, so that what was typed stays.
  - `backdropClassName?: string`: Adds classes to the layer that dims the page behind it.
- `DialogHeader`: plus the props of `<header>`
  - `className?: string`: Adds classes to its outermost element.
- `DialogIcon`: plus the props of `<span>`
  - `className?: string`: Adds classes to its outermost element.
  - `tone?: "accent" | "ai" | "danger" | "warning"`: The colour of the icon: `danger` for a loss, `warning` for a risk, `ai` for an agent, `accent` for the rest.
- `DialogTitle`: plus the props of Base UI [`Dialog.Title`](https://base-ui.com/react/components/dialog#title)
  - `className?: string`: Adds classes to its outermost element.
  - `size?: "regular" | "large"`: `large` is for a dialog that is a page of its own, such as a welcome.
- `DialogDescription`: plus the props of Base UI [`Dialog.Description`](https://base-ui.com/react/components/dialog#description)
  - `className?: string`: Adds classes to its outermost element.
- `DialogBody`: plus the props of `<div>`
  - `className?: string`: Adds classes to its outermost element.
  - `flush?: boolean`: Lets the content reach the edges of the dialog, for a table, a picture or columns with scroll areas of their own.
  - `columns?: string`: Columns with a line between them, as `grid-template-columns`. In a narrow dialog they stand below each other.
- `DialogScroll`: plus the props of `<div>`
  - `viewportRef?: Ref<HTMLDivElement>`: Leads to the element that scrolls, such as to move it from outside.
  - `viewportClassName?: string`: Adds classes to the element that scrolls.
  - `viewportProps?: HTMLAttributes<HTMLDivElement>`: Further props for the element that scrolls, such as `onScroll`.
  - `header?: ReactNode`: Stays above the content while that scrolls down, and goes along sideways, such as the head of a table.
  - `horizontal?: boolean`: Lets the content scroll sideways too.
  - `wheelSideways?: boolean`: With `horizontal`, lets an ordinary wheel move it sideways. For a strip such as chips or cards, not for code or a table one reads past.
  - `children: ReactNode`: The content that scrolls.
- `DialogFooter`: plus the props of `<footer>`
  - `className?: string`: Adds classes to its outermost element.
- `DialogClose`: plus the props of Base UI [`Dialog.Close`](https://base-ui.com/react/components/dialog#close)
- `DialogCloseButton`: plus the props of Base UI [`Dialog.Close`](https://base-ui.com/react/components/dialog#close)
  - `className?: string`: Adds classes to its outermost element.
  - `label?: string`: Your own words for the button that closes it.
  - `children?: ReactNode`: The icon of the button; without it a cross.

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
