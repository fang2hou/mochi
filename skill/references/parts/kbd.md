# kbd

Displays a key or shortcut inline or at row end.

```sh
npx @fang2hou/mochi@latest add kbd
```

Files: `kbd.tsx`, `kbd.css`. Comes with: `part`.

## Components

- `Kbd`: plus the props of `<span>` and `render`
- `Shortcut`: plus the props of `<span>` and `render`
  - `keys: readonly string[]`: The keys in their order. `mod` is ⌘ on Apple devices and Ctrl elsewhere; any other key stands as written.

## Sample

```tsx
import { Kbd } from "./kbd";

<Kbd>Enter</Kbd>;
```
