# button

Actions triggered on press; `IconButton` when the icon alone is clear, with its name as `label` and `count` for how many wait behind it.

Not for: async actions (`feedback`), or on-off states (`toggle`).

```sh
npx @fang2hou/mochi@latest add button
```

Files: `button.tsx`, `button.css`. Comes with: `control-count`, `part`, `press`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Button](https://base-ui.com/react/components/button).

## Components

- `Button`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `tone: ButtonTone`: Visual prominence: `primary` for the main call to action, `secondary` alongside it, `ghost`, `quiet`, or `plain` for lower emphasis, and `danger` for destructive actions.
  - `size?: ButtonSize`: The button dimensions: `regular` by default, `small` or `compact` in toolbars, rows, and cards, and `tiny` nested inside another control.
  - `leading?: ReactNode`: Content placed before the label, typically an `Icon`.
  - `trailing?: ReactNode`: Content placed after the label, such as an arrow or count.
  - `className?: string`: Adds CSS classes to the root element.
- `IconButton`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `label: string`: Describes the button action; announced by screen readers and shown in the tooltip.
  - `size?: ButtonSize`: The button dimensions: `regular` by default, `small` or `compact` in toolbars, rows, and cards, and `tiny` nested inside another control.
  - `tone?: IconButtonTone`: Visual style: `plain` shows a background only on hover, `quiet` and `secondary` always show a background, and `primary` marks the main action.
  - `count?: number`: A numeric badge shown next to the icon, such as cart items or unread notifications.
  - `tooltip?: boolean`: Displays `label` in a tooltip on hover. Set to `false` when the same label is already visible nearby.
  - `tooltipAlign?: "center" | "end"`: Horizontal alignment of the tooltip; use `end` near the right viewport edge.
  - `tooltipSide?: "bottom" | "top"`: Preferred side for the tooltip; use `top` when important content sits directly below the button.
  - `className?: string`: Adds CSS classes to the root element.
  - `children: ReactNode`: The icon or symbol representing the button action.

## Types

- `ButtonTone`: `"primary" | "secondary" | "ghost" | "quiet" | "plain" | "danger" | "danger-soft" | "danger-tint" | "warning" | "warning-soft" | "surface" | "ai"`
- `ButtonSize`: `"regular" | "small" | "compact" | "tiny"`
- `IconButtonTone`: `"primary" | "quiet" | "plain" | "ghost" | "secondary" | "danger" | "success"`

## Sample

```tsx
import { Button } from "./button";

<Button tone="primary">Save</Button>;
```
