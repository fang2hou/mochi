# button

Actions triggered on press; `IconButton` when the icon alone is clear, with its name as `label` and `count` for how many wait behind it.

Not for: async actions (`feedback`), or on-off states (`toggle`).

```sh
npx @fang2hou/mochi@latest add button
```

Files: `button.tsx`, `button.css`. Comes with: `control-count`, `part`, `press`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Button](https://base-ui.com/react/components/button).

## Components

- `Button`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `tone: ButtonTone`: `primary` for the one main action, `secondary` beside it, `ghost`, `quiet` and `plain` for less, `danger` for what deletes.
  - `size?: ButtonSize`: `regular` in most places, `small` and `compact` for bars, rows and cards, `tiny` inside another control.
  - `leading?: ReactNode`: Before the text, mostly an `Icon`.
  - `trailing?: ReactNode`: After the text, such as an arrow or a count.
  - `className?: string`: Adds classes to its outermost element.
- `IconButton`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `label: string`: What the button does. A screen reader says it, and the tooltip shows it.
  - `size?: ButtonSize`: `regular` in most places, `small` and `compact` for bars, rows and cards, `tiny` inside another control.
  - `tone?: IconButtonTone`: `plain` shows its ground only under the pointer, `quiet` and `secondary` always; `primary` is for the one main action.
  - `count?: number`: How many there are of it, written beside the icon: what is in the basket, what is new.
  - `tooltip?: boolean`: Shows `label` in a tooltip. Turn it off where the same words stand beside the button.
  - `tooltipAlign?: "center" | "end"`: Where the tooltip lines up; `end` for a button at the right edge of the window.
  - `tooltipSide?: "bottom" | "top"`: The side the tooltip shows on; `top` for a button with something important below it.
  - `className?: string`: Adds classes to its outermost element.
  - `children: ReactNode`: The icon, or anything else that stands for what the button does.

## Types

- `ButtonTone`: `"primary" | "secondary" | "ghost" | "quiet" | "plain" | "danger" | "danger-soft" | "danger-tint" | "warning" | "warning-soft" | "surface" | "ai"`
- `ButtonSize`: `"regular" | "small" | "compact" | "tiny"`
- `IconButtonTone`: `"primary" | "quiet" | "plain" | "ghost" | "secondary" | "danger" | "success"`

## Sample

```tsx
import { Button } from "./button";

<Button tone="primary">Save</Button>;
```
