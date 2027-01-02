# alert-dialog

Confirmation before an irreversible action; usually `ConfirmDialog`.

Not for: notifications (`toast`), or undoable actions (run first, offer undo in `toast`).

```sh
npx @fang2hou/mochi@latest add alert-dialog
```

Files: `alert-dialog.tsx`, `alert-dialog.css`. Comes with: `button`, `dialog`, `icon`, `part`, `portal-host`, `strong-ground`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Alert Dialog](https://base-ui.com/react/components/alert-dialog).

## Components

- `AlertDialog`: `locked?: boolean`; plus the props of Base UI [`AlertDialog.Root`](https://base-ui.com/react/components/alert-dialog#root)
  - `locked`: Neither Escape nor a close button closes it; only `open` does.
  - `open?: boolean`, from Base UI: Whether the dialog is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the dialog is initially open.
  - `onOpenChange?: (open: boolean, eventDetails: AlertDialog.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the alert dialog is opened or closed.
- `AlertDialogTrigger`: plus the props of Base UI [`AlertDialog.Trigger`](https://base-ui.com/react/components/alert-dialog#trigger)
- `AlertDialogContent`: `emphasis?: Emphasis`, `tone?: "neutral" | "warning" | "danger"`, `className?: string`, `container?: PortalContainer`, `backdropClassName?: string`; plus the props of Base UI [`AlertDialog.Popup`](https://base-ui.com/react/components/alert-dialog#popup)
  - `emphasis`: `strong` is for a question whose answer has heavy consequences and cannot be taken back, such as deleting a workspace with all its data. An ordinary delete stays `quiet`, or the deep ground would say nothing.
  - `tone`: What the ground says when it is `strong`.
- `ConfirmDialog`: `open: boolean`, `title: ReactNode`, `body?: ReactNode`, `confirmLabel: ReactNode`, `onConfirm: () => void`, `onCancel: () => void`, `icon?: LucideIcon`, `tone?: Extract<ButtonTone, "primary" | "danger" | "warning">`, `emphasis?: Emphasis`, `cancelLabel?: string`, `closeLabel?: string`, `locked?: boolean`, `className?: string`, `style?: CSSProperties`, `container?: PortalContainer`
  - `emphasis`: `strong` only where the consequence is heavy and cannot be taken back; an ordinary delete stays `quiet`.
  - `locked`: While the confirmed work runs: nothing closes the dialog and its buttons rest.
- `AlertDialogBody`: `className?: string`, `flush?: boolean`, `columns?: string`; plus the props of `<div>`
  - `flush`: Reaches the edges of the dialog, for a table, a picture or columns, which bring their own scroll areas.
  - `columns`: Columns with a line between them, as `grid-template-columns`; one below the other where the dialog is narrow.
- `AlertDialogClose`: plus the props of Base UI [`Dialog.Close`](https://base-ui.com/react/components/dialog#close)
- `AlertDialogCloseButton`: `className?: string`, `label?: string`, `children?: ReactNode`; plus the props of Base UI [`Dialog.Close`](https://base-ui.com/react/components/dialog#close)
- `AlertDialogDescription`: `className?: string`; plus the props of Base UI [`Dialog.Description`](https://base-ui.com/react/components/dialog#description)
- `AlertDialogFooter`: `className?: string`; plus the props of `<footer>`
- `AlertDialogHeader`: `className?: string`; plus the props of `<header>`
- `AlertDialogIcon`: `className?: string`, `tone?: "accent" | "ai" | "danger" | "warning"`; plus the props of `<span>`
- `AlertDialogTitle`: `className?: string`, `size?: "regular" | "large"`; plus the props of Base UI [`Dialog.Title`](https://base-ui.com/react/components/dialog#title)

## Types

- `Emphasis`: `"quiet" | "strong"`
- `PortalContainer`: `HTMLElement | ShadowRoot`
- `ButtonTone`: `"primary" | "secondary" | "ghost" | "quiet" | "plain" | "danger" | "danger-soft" | "danger-tint" | "warning" | "warning-soft" | "surface" | "ai"`

## Sample

```tsx
import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog";
import { Button } from "./button";
import { Icon } from "./icon";

<AlertDialog>
  <AlertDialogTrigger render={<Button tone="secondary" />}>
    Discard draft
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogIcon tone="danger">
        <Icon icon={Trash2} size={20} />
      </AlertDialogIcon>
      <AlertDialogTitle>Discard draft?</AlertDialogTitle>
      <AlertDialogDescription>
        The note you started hasn’t been saved.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogClose render={<Button tone="ghost" />}>
        Keep editing
      </AlertDialogClose>
      <AlertDialogClose render={<Button tone="danger" />}>
        Discard
      </AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>;
```
