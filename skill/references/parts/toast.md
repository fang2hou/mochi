# toast

Notification for background events or undoable actions.

Not for: inline button confirmation (`feedback`), form validation errors (`field`), or persistent callouts (`notice`).

```sh
npx @fang2hou/mochi@latest add toast
```

Files: `toast.tsx`, `toast.css`. Comes with: `button`, `icon`, `notice`, `part`, `portal-host`, `state-sign`, `success-glow`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Toast](https://base-ui.com/react/components/toast).

## Components

- `ToastProvider`: plus the props of Base UI [`Toast.Provider`](https://base-ui.com/react/components/toast#provider)
  - `className?: string`: Adds classes to its outermost element.
  - `closeLabel?: string`: Your own words for the button that closes a toast.
  - `container?: PortalContainer | null`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.
- `ToastStack`
  - `children: ReactNode`: The `Toast` elements that are shown.
  - `container?: PortalContainer | null`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.
- `Toast`
  - `children: ReactNode`: The text below the title, or the whole message without one.
  - `title?: ReactNode`: The message in a few words.
  - `tone?: ToastTone`: `success` for what went well, `danger` for what failed, `neutral` for the rest.
  - `urgent?: boolean`: Lets a screen reader say it at once, for what cannot wait.
  - `action?: ReactNode`: One small button, such as undo.
  - `onClose?: () => void`: Called by the button that closes it. Without it there is none, and the toast stays as long as it is rendered.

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
