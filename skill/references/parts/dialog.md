# dialog

Modal dialog that blocks the page until completed or closed, with five `size` presets up to near-fullscreen. Pressing outside does not close it, preventing accidental loss of typed input unless `disablePointerDismissal={false}` is set. Escape and the close button always close it unless `locked`.

Not for: confirmations (`alert-dialog`), small panels anchored to a trigger (`popover`), side panels keeping page context (`drawer`), or routable views (a page).

```sh
npx @fang2hou/mochi@latest add dialog
```

Files: `dialog.tsx`, `dialog.css`. Comes with: `button`, `icon`, `part`, `portal-host`, `scroll-area`, `ui-text`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Dialog](https://base-ui.com/react/components/dialog).

## Components

- `Dialog`: plus the props of Base UI [`Dialog.Root`](https://base-ui.com/react/components/dialog#root)
  - `locked?: boolean`: Prevents closing with Escape or the close button, so only `open` can close it. Use it for steps that must be completed.
  - `open?: boolean`, from Base UI: Whether the dialog is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the dialog is initially open.
  - `modal?: boolean | "trap-focus"`, from Base UI: Determines if the dialog enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Dialog.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the dialog is opened or closed.
- `DialogTrigger`: plus the props of Base UI [`Dialog.Trigger`](https://base-ui.com/react/components/dialog#trigger)
- `DialogContent`: plus the props of Base UI [`Dialog.Popup`](https://base-ui.com/react/components/dialog#popup)
  - `className?: string`: Adds CSS classes to the root element.
  - `size?: DialogSize`: `small` for brief prompts, `large` for long forms, `wide` for two columns, and `full` to fill the window.
  - `fixedHeight?: boolean`: Keeps a constant height regardless of content, always on for `full`. Use it for tabs, steps, or dynamic previews.
  - `container?: PortalContainer`: The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`.
  - `keepMounted?: boolean`: Keeps the content mounted in the DOM while closed so typed input is preserved.
  - `backdropClassName?: string`: Adds CSS classes to the backdrop overlay behind the popup.
- `DialogHeader`: plus the props of `<header>`
  - `className?: string`: Adds CSS classes to the root element.
- `DialogIcon`: plus the props of `<span>`
  - `className?: string`: Adds CSS classes to the root element.
  - `tone?: "accent" | "ai" | "danger" | "warning"`: The icon color: `danger` for destructive actions, `warning` for risks, `ai` for agent actions, or `accent` otherwise.
- `DialogTitle`: plus the props of Base UI [`Dialog.Title`](https://base-ui.com/react/components/dialog#title)
  - `className?: string`: Adds CSS classes to the root element.
  - `size?: "regular" | "large"`: The title size. Use `large` for standalone full-topic dialogs such as welcome screens.
- `DialogDescription`: plus the props of Base UI [`Dialog.Description`](https://base-ui.com/react/components/dialog#description)
  - `className?: string`: Adds CSS classes to the root element.
- `DialogBody`: plus the props of `<div>`
  - `className?: string`: Adds CSS classes to the root element.
  - `flush?: boolean`: Removes the padding so content reaches the dialog edges. Use it for tables, full-bleed images, or independently scrolling columns.
  - `columns?: string`: Defines divided columns using a `grid-template-columns` value, stacking vertically on narrow viewports.
- `DialogScroll`: plus the props of `<div>`
  - `viewportRef?: Ref<HTMLDivElement>`: Ref to the scrolling viewport element, for example to scroll it programmatically.
  - `viewportClassName?: string`: CSS classes added to the scrolling viewport element.
  - `viewportProps?: HTMLAttributes<HTMLDivElement>`: Additional props passed to the scrolling viewport element, such as `onScroll`.
  - `header?: ReactNode`: Sticky header that stays pinned vertically while scrolling horizontally with the content, such as a table header.
  - `horizontal?: boolean`: Enables horizontal scrolling in addition to vertical scrolling.
  - `wheelSideways?: boolean`: Translates vertical mouse-wheel scrolling into horizontal movement when `horizontal` is enabled. Use it for chip or card strips, not code blocks or tables.
  - `foot?: ReactNode`: Controls that float over the lower edge while the content scrolls on behind them, such as an `ActionBar`. The content ends clear above them.
  - `children: ReactNode`: The scrollable content.
- `DialogFooter`: plus the props of `<footer>`
  - `className?: string`: Adds CSS classes to the root element.
- `DialogClose`: plus the props of Base UI [`Dialog.Close`](https://base-ui.com/react/components/dialog#close)
- `DialogCloseButton`: plus the props of Base UI [`Dialog.Close`](https://base-ui.com/react/components/dialog#close)
  - `className?: string`: Adds CSS classes to the root element.
  - `label?: string`: Overrides the default label of the close button.
  - `children?: ReactNode`: Custom icon inside the button. Defaults to an X icon.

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
