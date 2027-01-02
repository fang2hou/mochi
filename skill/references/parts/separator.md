# separator

Divider between groups where spacing isn’t enough.

Not for: dividers between inline facts (use spacing, color, or `chip`), or under a page header.

```sh
npx @fang2hou/mochi@latest add separator
```

Files: `separator.tsx`, `separator.css`. Comes with: `part`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Separator](https://base-ui.com/react/components/separator).

## Components

- `Separator`: plus the props of Base UI [`Separator`](https://base-ui.com/react/components/separator#api-reference)
  - `className?: string`: Adds classes to its outermost element.

## Sample

```tsx
import { Separator } from "./separator";

<Separator style={{ width: 360 }} />;
```
