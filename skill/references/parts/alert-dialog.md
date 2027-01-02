# alert-dialog

Confirmation before an irreversible action; usually `ConfirmDialog`.

Not for: notifications (`toast`), or undoable actions (run first, offer undo in `toast`).

```sh
npx @fang2hou/mochi@latest add alert-dialog
```

Files: `alert-dialog.tsx`, `alert-dialog.css`. Comes with: `button`, `dialog`, `icon`, `part`, `portal-host`, `strong-ground`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Alert Dialog](https://base-ui.com/react/components/alert-dialog).

## Components

- `AlertDialog`: plus the props of Base UI [`AlertDialog.Root`](https://base-ui.com/react/components/alert-dialog#root)
  - `locked?: boolean`: Neither Escape nor a close button closes it, only `open` does. For a step that must be finished.
  - `open?: boolean`, from Base UI: Whether the dialog is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the dialog is initially open.
  - `onOpenChange?: (open: boolean, eventDetails: AlertDialog.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the alert dialog is opened or closed.
- `AlertDialogTrigger`: plus the props of Base UI [`AlertDialog.Trigger`](https://base-ui.com/react/components/alert-dialog#trigger)
- `AlertDialogContent`: plus the props of Base UI [`AlertDialog.Popup`](https://base-ui.com/react/components/alert-dialog#popup)
  - `emphasis?: Emphasis`: `strong` gives it a deep ground, for a decision with heavy consequences that cannot be taken back. An ordinary delete stays `quiet`.
  - `tone?: "neutral" | "warning" | "danger"`: The colour of the deep ground with `emphasis="strong"`: `warning` for a risk, `danger` for a loss.
  - `className?: string`: Adds classes to its outermost element.
  - `container?: PortalContainer`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.
  - `backdropClassName?: string`: Adds classes to the layer that dims the page behind it.
- `ConfirmDialog`
  - `open: boolean`: Shows the dialog. Set it back to `false` in `onConfirm` and `onCancel`.
  - `title: ReactNode`: The question, short and with the thing it is about.
  - `body?: ReactNode`: What follows from a yes, below the title.
  - `confirmLabel: ReactNode`: The text of the button that does it, best the verb itself, such as “Delete”.
  - `onConfirm: () => void`: Called when the user confirms. Close the dialog by `open` once the work is done.
  - `onCancel: () => void`: Called when the user cancels, closes the dialog or presses Escape.
  - `icon?: LucideIcon`: An icon for what is asked, over the title.
  - `tone?: Extract<ButtonTone, "primary" | "danger" | "warning">`: The colour of the confirming button: `danger` for what deletes, `warning` for what is risky, otherwise `primary`.
  - `emphasis?: Emphasis`: `strong` only where the consequence is heavy and cannot be taken back. An ordinary delete stays `quiet`.
  - `cancelLabel?: string`: Your own words for the button that cancels.
  - `closeLabel?: string`: Your own words for the button that closes the dialog.
  - `locked?: boolean`: Keeps the dialog open and its buttons at rest while the confirmed work runs.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
  - `container?: PortalContainer`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.
- `AlertDialogBody`: plus the props of `<div>`
  - `className?: string`: Adds classes to its outermost element.
  - `flush?: boolean`: Lets the content reach the edges of the dialog, for a table, a picture or columns with scroll areas of their own.
  - `columns?: string`: Columns with a line between them, as `grid-template-columns`. In a narrow dialog they stand below each other.
- `AlertDialogClose`: plus the props of Base UI [`Dialog.Close`](https://base-ui.com/react/components/dialog#close)
- `AlertDialogCloseButton`: plus the props of Base UI [`Dialog.Close`](https://base-ui.com/react/components/dialog#close)
  - `className?: string`: Adds classes to its outermost element.
  - `label?: string`: Your own words for the button that closes it.
  - `children?: ReactNode`: The icon of the button; without it a cross.
- `AlertDialogDescription`: plus the props of Base UI [`Dialog.Description`](https://base-ui.com/react/components/dialog#description)
  - `className?: string`: Adds classes to its outermost element.
- `AlertDialogFooter`: plus the props of `<footer>`
  - `className?: string`: Adds classes to its outermost element.
- `AlertDialogHeader`: plus the props of `<header>`
  - `className?: string`: Adds classes to its outermost element.
- `AlertDialogIcon`: plus the props of `<span>`
  - `className?: string`: Adds classes to its outermost element.
  - `tone?: "accent" | "ai" | "danger" | "warning"`: The colour of the icon: `danger` for a loss, `warning` for a risk, `ai` for an agent, `accent` for the rest.
- `AlertDialogTitle`: plus the props of Base UI [`Dialog.Title`](https://base-ui.com/react/components/dialog#title)
  - `className?: string`: Adds classes to its outermost element.
  - `size?: "regular" | "large"`: `large` is for a dialog that is a page of its own, such as a welcome.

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
