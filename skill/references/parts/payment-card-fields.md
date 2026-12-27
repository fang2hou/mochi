# payment-card-fields

Fields for card number, expiry, security code, and name (`PaymentCardFields`), or together with the card (`PaymentCardForm`). Groups digits by network; stores and sends nothing.

Not for: a production checkout: card data belongs in the hosted fields of your payment provider.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/payment-card-fields
```

Files: `payment-card-fields.tsx`, `payment-card-fields.css`. Comes with: `field`, `field-box`, `input`, `part`, `payment-card`, `payment-number`, `ui-text`.

## Components

- `PaymentCardFields`: `value: PaymentCardDetails`, `onValueChange: (value: PaymentCardDetails) => void`, `onPartChange?: (part: PaymentCardPart | undefined) => void`, `errors?: Readonly<Partial<Record<PaymentCardPart, string>>>`, `size?: FieldSize`, `disabled?: boolean`, `numberLabel?: string`, `nameLabel?: string`, `expiryLabel?: string`, `codeLabel?: string`, `expiryHint?: string`; plus the props of `<div>`
  - `onPartChange`: For the card beside the fields.
- `PaymentCardForm`: `card?: Pick<PaymentCardProps, "color" | "marks" | "tilt">`, `value: PaymentCardDetails`, `onValueChange: (value: PaymentCardDetails) => void`, `onPartChange?: (part: PaymentCardPart | undefined) => void`, `errors?: Readonly<Partial<Record<PaymentCardPart, string>>>`, `size?: FieldSize`, `disabled?: boolean`, `numberLabel?: string`, `nameLabel?: string`, `expiryLabel?: string`, `codeLabel?: string`, `expiryHint?: string`; plus the props of `<div>`
  - `card`: What else the card is to look like.
  - `onPartChange`: For the card beside the fields.

Also exports: `emptyCard`.

## Types

- `PaymentCardDetails`: `{ number: string; name: string; expiry: string; code: string }`
- `PaymentCardPart`: `"number" | "name" | "expiry" | "code"`
- `FieldSize`: `"large" | "regular" | "small" | "compact"`
- `PaymentCardProps`: `{ number?: string; last4?: string; name?: string; expiry?: string; code?: string; network?: PaymentNetwork; marks?: NetworkMarks; focus?: PaymentCardPart; expired?: boolean; expiryLabel?: string; codeLabel?: string; cardLabel?: string; expiredLabel?: string; size?: "regular" | "mini"; color?: string; selected?: boolean; tilt?: boolean; color?: string; selected?: boolean; tilt?: boolean }`
