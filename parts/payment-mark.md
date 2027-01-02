# payment-mark

What every brand’s mark is drawn with: its two forms, and its colors or shades of the text color. Needed only to add a brand of your own.

```sh
npx @fang2hou/mochi@latest add payment-mark
```

Files: `payment-mark.tsx`, `payment-mark.css`. Comes with: `part`.

## Components

- `PaymentMark`: plus the props of `<svg>`
  - `form?: "compact" | "full"`: `compact` renders a square icon mark; `full` includes the brand wordmark where supported.
  - `tone?: PaymentMarkTone`: `color` uses brand colors, `mono` inherits text color, and `auto` adapts to the parent row or card.
  - `of: Drawings`: Brand SVG artwork definitions keyed by `form`.

## Types

- `PaymentMarkTone`: `"auto" | "color" | "mono"`
- `Drawings`: `{ compact: Drawing; full: Drawing & { readonly sign?: { readonly scale: number; readonly x: number; readonly y: number; readonly isOwn?: boolean; }; } }`
- `Drawing`: `{ width: number; shapes: readonly Shape[]; mono?: readonly { readonly d: string; readonly depth?: number }[] }`
- `Shape`: `{ paint: string | Ramp; d: string; isUnder?: boolean }`
- `Ramp`: `{ from: number; to: number; stops: readonly (readonly [offset: number, color: string])[] }`
