# toast

Notification for background events or undoable actions.

Not for: inline button confirmation (`feedback`), form validation errors (`field`), or persistent callouts (`notice`).

```sh
npx @fang2hou/mochi@latest add toast
```

Files: `toast.tsx`, `toast.css`. Comes with: `button`, `icon`, `notice`, `part`, `portal-host`, `state-sign`, `success-glow`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Toast](https://base-ui.com/react/components/toast).

## Components

- `ToastProvider`: plus the props of Base UI [`Toast.Provider`](https://base-ui.com/react/components/toast#provider)
  - `className?: string`: Adds CSS classes to the root element.
  - `closeLabel?: string`: Overrides the default label of the toast close button.
  - `container?: PortalContainer | null`: The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`.
- `ToastStack`
  - `children: ReactNode`: The active `Toast` elements to render.
  - `container?: PortalContainer | null`: The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`.
- `Toast`
  - `children: ReactNode`: Body text below the title, or the entire message when no title is set.
  - `title?: ReactNode`: A brief heading summarizing the notification.
  - `tone?: ToastTone`: Use `success` for completed actions, `danger` for errors, or `neutral` for general updates.
  - `urgent?: boolean`: Announces the toast immediately to screen readers. Use it for critical alerts that cannot wait.
  - `action?: ReactNode`: A compact action button, such as undo.
  - `onClose?: () => void`: Called when the close button is clicked. Omit it to hide the button and keep the toast visible while mounted.

Also exports: `useToast`, `createToaster`.

## Types

- `PortalContainer`: `HTMLElement | ShadowRoot`
- `ToastTone`: `"neutral" | "success" | "danger"`

## Sample

```tsx
// ToastProvider stands once around the app.
const toast = useToast();

const id = toast.add({
  type: "success",
  title: "議事録を削除しました",
  actionProps: { children: "元に戻す", onClick: () => toast.close(id) },
});
```
