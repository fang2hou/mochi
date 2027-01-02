# button

Actions triggered on press; `IconButton` when the icon alone is clear, with its name as `label` and `count` for how many wait behind it.

Not for: async actions (`feedback`), or on-off states (`toggle`).

```sh
npx @fang2hou/mochi@latest add button
```

Files: `button.tsx`, `button.css`. Comes with: `control-count`, `part`, `press`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Button](https://base-ui.com/react/components/button).

## Components

- `Button`: `tone: ButtonTone`, `size?: ButtonSize`, `leading?: ReactNode`, `trailing?: ReactNode`, `className?: string`; plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
- `IconButton`: `label: string`, `size?: ButtonSize`, `tone?: IconButtonTone`, `count?: number`, `tooltip?: boolean`, `tooltipAlign?: "center" | "end"`, `tooltipSide?: "bottom" | "top"`, `className?: string`, `children: ReactNode`; plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `count`: How many there are of it, beside the icon: what is in the basket, what is new.

## Types

- `ButtonTone`: `"primary" | "secondary" | "ghost" | "quiet" | "plain" | "danger" | "danger-soft" | "danger-tint" | "warning" | "warning-soft" | "surface" | "ai"`
- `ButtonSize`: `"regular" | "small" | "compact" | "tiny"`
- `IconButtonTone`: `"primary" | "quiet" | "plain" | "ghost" | "secondary" | "danger" | "success"`

## Sample

```tsx
import { Button } from "./button";

<Button tone="primary">Save</Button>;
```
