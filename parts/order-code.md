# order-code

Shows a `RedeemCode` field until a promo or gift code is applied. Then shows the code, the amount deducted, and a button to remove it.

```sh
npx @fang2hou/mochi@latest add order-code
```

Files: `order-code.tsx`, `order-code.css`. Comes with: `icon`, `order-savings`, `part`, `payment-icons`, `redeem-code`, `text-morph`.

## Components

- `OrderCode`: plus the props of `<div>`
  - `name: string`: Row label shown before any code is applied, such as “Promo code”.
  - `mark?: ReactNode`: Leading 20 px `Icon` or brand mark placed before the row label.
  - `off: number`: Discount amount deducted by the code, in the `OrderSavings` currency.
  - `left: number`: Remaining balance due after this deduction.
  - `leftLabel?: string`: Overrides the default text for the remaining balance due, using `{amount}` for the sum.
  - `onRemove: () => void`: Called when the applied code is removed.
  - `className?: string`: Adds CSS classes to the root element.
  - `value: string`: The controlled code string in the input, kept visible regardless of validation outcome.
  - `onValueChange: (value: string) => void`: Called with the next value whenever the selection changes.
  - `state: RedeemState`: Redemption status: `idle`, `checking`, `done`, or a rejection reason (`used`, `expired`, `unfit`, `missing`, `blocked`).
  - `onRedeem: (code: string) => void`: Called with the normalized code (trimmed of spaces and uppercased) when submitted.
  - `rule?: RedeemCodeRule`: Allowed character set and grouping pattern used to auto-correct minor typing slips.
  - `message?: string`: Supplemental detail added to the status message, such as a minimum order amount.
  - `blockedUntil?: number`: Timestamp until retries are unlocked in the `blocked` state, in milliseconds since the Unix epoch.
  - `placeholder?: string`: Example code shown as placeholder text when the field is empty.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `texts?: Readonly<Partial<Record<RedeemText, string>>>`: Overrides the default text for any built-in strings, keyed by name.
