# toggle-icon

Crossfades an outline icon to its filled state in place, for custom buttons with `aria-pressed`: `<ToggleIcon off={…} on={…} />`.

Not for: a `toggle` (use `pressedIcon`), or distinct action icons like play and pause.

```sh
npx @fang2hou/mochi@latest add toggle-icon
```

Files: `toggle-icon.tsx`, `toggle-icon.css`.

## Components

- `ToggleIcon`
  - `off: ReactNode`: The icon shown while unpressed, typically an outline style.
  - `on: ReactNode`: The icon shown while pressed, typically a filled style.
