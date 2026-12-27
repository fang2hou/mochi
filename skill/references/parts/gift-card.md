# gift-card

Gift card with its message, balance, and expiry, whose code comes out at the till; the balance counts down when a part is used. `GiftCardLookChoice` offers the designs, `amount-choice` the sums.

Not for: a promo code (`redeem-code`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/gift-card
```

Files: `gift-card.tsx`, `gift-card.css`. Comes with: `card-face`, `counted-amount`, `icon`, `money-format`, `part`, `press`, `radio-group`, `small-mochi`, `till-card`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `GiftCard`: `amount: number`, `balance?: number`, `currency: string`, `locale?: string`, `look?: GiftCardLook`, `name?: string`, `mark?: ReactNode`, `from?: string`, `message?: string`, `until?: ReactNode`, `balanceLabel?: string`, `ofLabel?: string`, `fromLabel?: string`, `value?: string`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`, `codeNote?: ReactNode`, `copyLabel?: string`, `copiedLabel?: string`, `color?: string`, `selected?: boolean`, `tilt?: boolean`, `color?: string`, `selected?: boolean`, `tilt?: boolean`, `number: string`, `code?: string`, `format?: ScanCodeFormat`, `groups?: readonly number[]`; plus the props of `<div>`
  - `amount`: What it was given with, and what of it is left; without `balance` all of it.
  - `until`: Until when it can be used, in words.
  - `ofLabel`: With `{amount}` in it.
  - `fromLabel`: With `{name}` in it.
  - `value`: Names it in a `CardWallet`.
  - `codeNote`: A line below the number, such as a PIN or when the code changes.
  - `color`: The colour of whoever gives out the card, a token or their own. Only its hue and a part of its strength are taken, so what is written on the card can be read on either side.
  - `selected`: A line around the card that has been chosen.
  - `tilt`: Leans a little towards the pointer. Off in a list.
  - `color`: The colour of whoever gives out the card, a token or their own. Only its hue and a part of its strength are taken, so what is written on the card can be read on either side.
  - `selected`: A line around the card that has been chosen.
  - `tilt`: Leans a little towards the pointer. Off in a list.
  - `code`: What the code says where that is not the number itself.
  - `groups`: How the digits below it stand together.
- `GiftCardLookChoice`: `value: GiftCardLook`, `onValueChange: (value: GiftCardLook) => void`, `looks?: readonly GiftCardLook[]`, `color?: string`, `label?: string`, `names?: Readonly<Partial<Record<GiftCardLook, string>>>`, `className?: string`, `style?: CSSProperties`
  - `names`: Names of your own for the looks.

## Types

- `GiftCardLook`: `"plain" | "mochi" | "ribbon" | "dots"`

## Sample

```tsx
import { GiftCard } from "./gift-card";

<GiftCard
  look="ribbon"
  color="var(--color-danger)"
  name="Blue Fern Books"
  number="0000482610573926"
  amount={50}
  currency="USD"
  from="Maya"
  message="Happy birthday! Enjoy a good book."
  until="Valid through 12/31/2027"
  style={{ width: 360 }}
/>;
```
