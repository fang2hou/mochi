# separator

Divider between groups where spacing isn’t enough.

Not for: dividers between inline facts (use spacing, color, or `chip`), or under a page header.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/separator
```

Files: `separator.tsx`, `separator.css`. Comes with: `part`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Separator`: `className?: string`; plus the props of Base UI `Separator`

## Sample

```tsx
import { Separator } from "./separator";

<Separator style={{ width: 360 }} />;
```
