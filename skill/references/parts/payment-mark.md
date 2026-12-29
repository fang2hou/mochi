# payment-mark

What every brand’s mark is drawn with: its two forms, and its colors or shades of the text color. Needed only to add a brand of your own.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz payment-mark
```

Files: `payment-mark.tsx`, `payment-mark.css`. Comes with: `part`.

## Components

- `PaymentMark`: `form?: "compact" | "full"`, `tone?: PaymentMarkTone`, `of: Drawings`; plus the props of `<svg>`
  - `form`: The sign alone in a square, or with its lettering as the brand sets it. Some brands have only one of them.
  - `tone`: In the colours of the brand or in the one of the text. By itself it follows the row or card it is in.

## Types

- `PaymentMarkTone`: `"auto" | "color" | "mono"`
- `Drawings`: `{ compact: Drawing; full: Drawing & { readonly sign?: { readonly scale: number; readonly x: number; readonly y: number; readonly isOwn?: boolean; }; } }`
- `Drawing`: `{ width: number; shapes: readonly Shape[]; mono?: readonly { readonly d: string; readonly depth?: number }[] }`
- `Shape`: `{ paint: string | Ramp; d: string; isUnder?: boolean }`
- `Ramp`: `{ from: number; to: number; stops: readonly (readonly [offset: number, color: string])[] }`
