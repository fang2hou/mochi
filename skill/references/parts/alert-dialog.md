# alert-dialog

Confirmation before an irreversible action; usually `ConfirmDialog`.

Not for: notifications (`toast`), or undoable actions (run first, offer undo in `toast`).

```sh
npx @fang2hou/mochi@latest add alert-dialog
```

Files: `alert-dialog.tsx`, `alert-dialog.css`. Comes with: `button`, `dialog`, `icon`, `part`, `portal-host`, `strong-ground`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Alert Dialog](https://base-ui.com/react/components/alert-dialog).

## Components

- `AlertDialog`: plus the props of Base UI [`AlertDialog.Root`](https://base-ui.com/react/components/alert-dialog#root)
  - `locked?: boolean`: Prevents closing with Escape or the close button, so only `open` can close it. Use it for steps that must be completed.
  - `open?: boolean`, from Base UI: Whether the dialog is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the dialog is initially open.
  - `onOpenChange?: (open: boolean, eventDetails: AlertDialog.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the alert dialog is opened or closed.
- `AlertDialogTrigger`: plus the props of Base UI [`AlertDialog.Trigger`](https://base-ui.com/react/components/alert-dialog#trigger)
- `AlertDialogContent`: plus the props of Base UI [`AlertDialog.Popup`](https://base-ui.com/react/components/alert-dialog#popup)
  - `emphasis?: Emphasis`: Sets the visual weight: `strong` applies a dark background, while ordinary deletions stay `quiet`. Use `strong` for irreversible decisions with serious consequences.
  - `tone?: "neutral" | "warning" | "danger"`: Sets the background color when `emphasis="strong"`: `warning` for risky actions, or `danger` for destructive ones.
  - `className?: string`: Adds CSS classes to the root element.
  - `container?: PortalContainer`: The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`.
  - `backdropClassName?: string`: Adds CSS classes to the backdrop overlay behind the popup.
- `ConfirmDialog`
  - `open: boolean`: Shows the dialog when `true`. Reset it to `false` inside `onConfirm` and `onCancel`.
  - `title: ReactNode`: A concise confirmation question naming the target item.
  - `body?: ReactNode`: Explanatory content below the title describing what happens on confirmation.
  - `confirmLabel: ReactNode`: The confirm button label, ideally a specific action verb such as “Delete”.
  - `onConfirm: () => void`: Called when the user confirms. Close the dialog via `open` once the action finishes.
  - `onCancel: () => void`: Called when the user cancels, clicks the close button, or presses Escape.
  - `icon?: LucideIcon`: An icon representing the action, displayed above the title.
  - `tone?: Extract<ButtonTone, "primary" | "danger" | "warning">`: The confirm button color: `danger` for deletions, `warning` for risky actions, or `primary` otherwise.
  - `emphasis?: Emphasis`: Sets the visual weight: `quiet` for standard deletions, or `strong` only for severe, irreversible consequences.
  - `cancelLabel?: string`: Overrides the default label of the cancel button.
  - `closeLabel?: string`: Overrides the default label of the close button.
  - `locked?: boolean`: Prevents closing and disables buttons while the confirmed action is in progress.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
  - `container?: PortalContainer`: The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`.
- `AlertDialogBody`: plus the props of `<div>`
  - `className?: string`: Adds CSS classes to the root element.
  - `flush?: boolean`: Removes the padding so content reaches the dialog edges. Use it for tables, full-bleed images, or independently scrolling columns.
  - `columns?: string`: Defines divided columns using a `grid-template-columns` value, stacking vertically on narrow viewports.
- `AlertDialogClose`: plus the props of Base UI [`Dialog.Close`](https://base-ui.com/react/components/dialog#close)
- `AlertDialogCloseButton`: plus the props of Base UI [`Dialog.Close`](https://base-ui.com/react/components/dialog#close)
  - `className?: string`: Adds CSS classes to the root element.
  - `label?: string`: Overrides the default label of the close button.
  - `children?: ReactNode`: Custom icon inside the button. Defaults to an X icon.
- `AlertDialogDescription`: plus the props of Base UI [`Dialog.Description`](https://base-ui.com/react/components/dialog#description)
  - `className?: string`: Adds CSS classes to the root element.
- `AlertDialogFooter`: plus the props of `<footer>`
  - `className?: string`: Adds CSS classes to the root element.
- `AlertDialogHeader`: plus the props of `<header>`
  - `className?: string`: Adds CSS classes to the root element.
- `AlertDialogIcon`: plus the props of `<span>`
  - `className?: string`: Adds CSS classes to the root element.
  - `tone?: "accent" | "ai" | "danger" | "warning"`: The icon color: `danger` for destructive actions, `warning` for risks, `ai` for agent actions, or `accent` otherwise.
- `AlertDialogTitle`: plus the props of Base UI [`Dialog.Title`](https://base-ui.com/react/components/dialog#title)
  - `className?: string`: Adds CSS classes to the root element.
  - `size?: "regular" | "large"`: The title size. Use `large` for standalone full-topic dialogs such as welcome screens.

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
