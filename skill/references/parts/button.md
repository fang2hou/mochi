# button

Actions triggered on press; `IconButton` when the icon alone is clear, with its name as `label`.

Not for: async actions (`feedback`), or on-off states (`toggle`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/button
```

Files: `button.tsx`, `button.css`. Comes with: `part`, `press`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Button`: `tone: ButtonTone`, `size?: ButtonSize`, `leading?: ReactNode`, `trailing?: ReactNode`, `className?: string`; plus the props of Base UI `Button`
- `IconButton`: `label: string`, `size?: ButtonSize`, `tone?: IconButtonTone`, `tooltip?: boolean`, `tooltipAlign?: "center" | "end"`, `tooltipSide?: "bottom" | "top"`, `className?: string`, `children: ReactNode`; plus the props of Base UI `Button`

## Types

- `ButtonTone`: `"primary" | "secondary" | "ghost" | "quiet" | "plain" | "danger" | "danger-soft" | "danger-tint" | "warning" | "warning-soft" | "surface" | "ai"`
- `ButtonSize`: `"regular" | "small" | "compact" | "tiny"`
- `IconButtonTone`: `"primary" | "quiet" | "plain" | "ghost" | "secondary" | "danger" | "success"`

## Sample

```tsx
import { Button } from "./button";

<Button tone="primary">Save</Button>;
```
