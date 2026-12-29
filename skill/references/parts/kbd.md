# kbd

Displays a key or shortcut inline or at row end.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz kbd
```

Files: `kbd.tsx`, `kbd.css`. Comes with: `part`.

## Components

- `Kbd`: plus the props of `<span>` and `render`
- `Shortcut`: `keys: readonly string[]`; plus the props of `<span>` and `render`
  - `keys`: Names such as "mod", which is ⌘ on Apple devices and Ctrl elsewhere; any other key stands as written.

## Sample

```tsx
import { Kbd } from "./kbd";

<Kbd>Enter</Kbd>;
```
