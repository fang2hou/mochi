# toast

Notification for background events or undoable actions.

Not for: inline button confirmation (`feedback`), form validation errors (`field`), or persistent callouts (`notice`).

```sh
npx @fang2hou/mochi@latest add toast
```

Files: `toast.tsx`, `toast.css`. Comes with: `button`, `icon`, `notice`, `part`, `portal-host`, `state-sign`, `success-glow`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Toast](https://base-ui.com/react/components/toast).

## Components

- `ToastProvider`: `className?: string`, `closeLabel?: string`, `container?: PortalContainer | null`; plus the props of Base UI [`Toast.Provider`](https://base-ui.com/react/components/toast#provider)
- `ToastStack`: `children: ReactNode`, `container?: PortalContainer | null`
- `Toast`: `children: ReactNode`, `title?: ReactNode`, `tone?: ToastTone`, `urgent?: boolean`, `action?: ReactNode`, `onClose?: () => void`
  - `onClose`: Without it the toast has no close button and stays as long as it is rendered.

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
