# gift-card

Gift card with its message, balance, and expiry, whose code comes out at the till; the balance counts down when a part is used. `GiftCardDesignPicker` offers the designs, `radio-group` the sums.

Not for: a promo code (`redeem-code`).

```sh
npx @fang2hou/mochi@latest add gift-card
```

Files: `gift-card.tsx`, `gift-card.css`. Comes with: `card-face`, `counted-amount`, `icon`, `money-format`, `part`, `payment-icons`, `press`, `radio-group`, `small-mochi`, `till-card`, `ui-text`. npm: `@base-ui/react@^1.10.0`.

## Components

- `GiftCard`: plus the props of `<div>`, `CardLook`
  - `amount: number`: What the card was given with.
  - `balance?: number`: What is left of `amount`. Without it all of it is left.
  - `currency: string`: The currency as a code such as `JPY` or `EUR`.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
  - `look?: GiftCardLook`: The drawing on the card: `plain`, `mochi`, `ribbon` or `dots`.
  - `name?: string`: The name on the card, such as that of the shop.
  - `mark?: ReactNode`: The sign of whoever gives out the card. Without it an icon of a gift card stands there.
  - `from?: string`: The name of whoever gives it.
  - `message?: string`: A few words from whoever gives it, on the card.
  - `until?: ReactNode`: Until when it can be used, in words.
  - `balanceLabel?: string`: Your own words for the name of what is left.
  - `ofLabel?: string`: Your own words for what it was given with, with `{amount}` in the place of the sum.
  - `fromLabel?: string`: Your own words for whom it is from, with `{name}` in the place of the name.
  - `value?: string`: Names the card in a `CardWallet`.
  - `open?: boolean`: Draws the slip with the code out from under the card, and back.
  - `defaultOpen?: boolean`: Shows the slip with the code at the beginning.
  - `onOpenChange?: (open: boolean) => void`: Called with the new state when the slip is drawn out or goes back.
  - `codeNote?: ReactNode`: A line below the number, such as a PIN or when the code changes.
  - `copyLabel?: string`: Your own words for the button that copies the number.
  - `copiedLabel?: string`: Your own words for the state once the number is copied.
  - `color?: string`: The colour of whoever gives out the card. It is toned so that what is written on the card can always be read.
  - `selected?: boolean`: Draws a line around the card that has been chosen.
  - `number: string`: The number of the card, below its code, with a button that copies it.
  - `code?: string`: What the code says, where that is not the number itself.
  - `format?: ScanCodeFormat`: `bar` is Code 128, which tills read, for Latin letters and digits. `qr` holds any text.
  - `groups?: readonly number[]`: How many digits of the number stand together, such as `[4, 4, 4]`.
- `GiftCardDesignPicker`
  - `value: GiftCardLook`: The look that is chosen.
  - `onValueChange: (value: GiftCardLook) => void`: Called with the new value whenever it changes.
  - `looks?: readonly GiftCardLook[]`: The looks to choose from, in this order.
  - `color?: string`: The colour the small cards are shown in.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `names?: Readonly<Partial<Record<GiftCardLook, string>>>`: Names of your own for the looks, by their key.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.

## Types

- `GiftCardLook`: `"plain" | "mochi" | "ribbon" | "dots"`

## Sample

```tsx
import { GiftCard } from "./gift-card";

<GiftCard
  look="ribbon"
  color="var(--color-danger)"
  name="Euclid Books"
  number="2907315560948217"
  amount={50}
  currency="USD"
  from="Maya"
  message="Happy birthday! Enjoy a good book."
  until="Valid through 12/31/2027"
  style={{ width: 360 }}
/>;
```
