# anchored-popover

Programmatic popover anchored to an element or text selection.

Not for: a popup with its own trigger (`popover`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz anchored-popover
```

Files: `anchored-popover.tsx`. Comes with: `part`, `popover`, `portal-host`. npm: `@floating-ui/dom@^1.8.1`.

## Components

- `AnchoredPopover`: `open: boolean`, `anchor: RefObject<Reference>`, `onClose: () => void`, `children: ReactNode`, `className?: string`, `style?: CSSProperties`, `id?: string`, `role?: string`, `label?: string`, `placement?: Placement`, `gap?: number`, `disablePointerDismissal?: boolean`, `focusOnOpen?: boolean`, `returnFocus?: boolean`, `lockSide?: boolean`, `staysOnAxis?: boolean`, `container?: PortalContainer`
  - `anchor`: An element, or a virtual one for a place in a text.
  - `disablePointerDismissal`: A press outside does not close it, so what was typed is not lost.
  - `focusOnOpen`: For a panel opened from a menu, whose focus would otherwise go back to the button.
  - `returnFocus`: Off for a panel that never takes the focus, when the caret goes on to somewhere else as it closes.
  - `lockSide`: For a panel whose height changes while it is open: it stays on the side it opened on.
  - `staysOnAxis`: Above or below, however little room there is, for a panel that is as wide as its field.

## Types

- `Reference`: `HTMLElement | VirtualElement | null`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { AnchoredPopover } from "./anchored-popover";

<AnchoredPopover
  open={open}
  anchor={trigger}
  onClose={() => setOpen(false)}
  label="Comment"
  focusOnOpen
>
  <div
    style={{
      display: "grid",
      gap: "var(--space-4)",
      width: 280,
      padding: "var(--space-6)",
    }}
  >
    <strong>Comment</strong>
    <span
      style={{
        color: "var(--color-text-3)",
        fontSize: "var(--text-note)",
      }}
    >
      Focus lands right here after the menu closes.
    </span>
  </div>
</AnchoredPopover>;
```
