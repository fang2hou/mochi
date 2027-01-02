# payment-mark

What every brand’s mark is drawn with: its two forms, and its colors or shades of the text color. Needed only to add a brand of your own.

```sh
npx @fang2hou/mochi@latest add payment-mark
```

Files: `payment-mark.tsx`, `payment-mark.css`. Comes with: `part`.

## Components

- `PaymentMark`: plus the props of `<svg>`
  - `form?: "compact" | "full"`: `compact` is the sign alone in a square, `full` has the lettering of the brand. Some brands have only one of them.
  - `tone?: PaymentMarkTone`: `color` for the colours of the brand, `mono` for the one of the text. `auto` follows the row or card it is in.
  - `of: Drawings`: The drawings of the brand, by `form`.

## Types

- `PaymentMarkTone`: `"auto" | "color" | "mono"`
- `Drawings`: `{ compact: Drawing; full: Drawing & { readonly sign?: { readonly scale: number; readonly x: number; readonly y: number; readonly isOwn?: boolean; }; } }`
- `Drawing`: `{ width: number; shapes: readonly Shape[]; mono?: readonly { readonly d: string; readonly depth?: number }[] }`
- `Shape`: `{ paint: string | Ramp; d: string; isUnder?: boolean }`
- `Ramp`: `{ from: number; to: number; stops: readonly (readonly [offset: number, color: string])[] }`
