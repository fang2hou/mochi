# toggle-icon

Crossfades an outline icon to its filled state in place, for custom buttons with `aria-pressed`: `<ToggleIcon off={…} on={…} />`.

Not for: a `toggle` (use `pressedIcon`), or distinct action icons like play and pause.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/toggle-icon
```

Files: `toggle-icon.tsx`, `toggle-icon.css`.

## Components

- `ToggleIcon`: `off: ReactNode`, `on: ReactNode`
