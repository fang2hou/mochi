# order-code

Shows a `RedeemCode` field until a promo or gift code is applied. Then shows the code, the amount deducted, and a button to remove it.

```sh
npx @fang2hou/mochi@latest add order-code
```

Files: `order-code.tsx`, `order-code.css`. Comes with: `icon`, `order-savings`, `part`, `payment-icons`, `redeem-code`, `text-morph`.

## Components

- `OrderCode`: plus the props of `<div>`
  - `name: string`: What stands in the row until a code is in use, such as “Promo code”.
  - `mark?: ReactNode`: The sign before the name, an `Icon` of 20 px or a mark.
  - `off: number`: How much the code takes off, in the currency of the `OrderSavings`.
  - `left: number`: What is left to pay after it.
  - `leftLabel?: string`: Your own words for what is left to pay, with `{amount}` in the place of the sum.
  - `onRemove: () => void`: Called when the code in use is taken back.
  - `className?: string`: Adds classes to its outermost element.
  - `value: string`: The code as it stands in the field. It stays there whatever comes of it.
  - `onValueChange: (value: string) => void`: Called with the new value whenever it changes.
  - `state: RedeemState`: What came of the code: `checking`, `done`, or why it does not hold, such as `used`, `expired`, `missing` or `blocked`.
  - `onRedeem: (code: string) => void`: Called with the code as it was meant: without gaps and in capitals.
  - `rule?: RedeemCodeRule`: Which characters a code may have and how they stand together, so that slips of the hand are put right.
  - `message?: string`: Says more than the built-in sentence, such as from which sum the code holds.
  - `blockedUntil?: number`: Until when nobody can try again, in milliseconds since 1970, for the state `blocked`.
  - `placeholder?: string`: An example of a code in the empty field.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `texts?: Readonly<Partial<Record<RedeemText, string>>>`: Your own words for any of the built-in texts, by their key.
