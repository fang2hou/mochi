# payment-card-fields

Fields for card number, expiry, security code, and name (`PaymentCardFields`), or together with the card (`PaymentCardForm`). Groups digits by network; stores and sends nothing.

Not for: a production checkout: card data belongs in the hosted fields of your payment provider.

```sh
npx @fang2hou/mochi@latest add payment-card-fields
```

Files: `payment-card-fields.tsx`, `payment-card-fields.css`. Comes with: `digits-input`, `field`, `field-box`, `input`, `part`, `payment-card`, `payment-number`, `ui-text`, `use-form-value`, `use-joined-ref`.

## Components

- `PaymentCardFields`: plus the props of `<div>`
  - `value?: PaymentCardDetails | undefined`: The details of the card, where the app keeps them.
  - `defaultValue?: PaymentCardDetails`: The details of the card it begins with.
  - `onValueChange?: (value: PaymentCardDetails) => void`: Called with all details whenever one of them changes.
  - `onPartChange?: (part: PaymentCardPart | undefined) => void`: Called with the field that has the focus, to show the same on a `PaymentCard` beside it, or `undefined` without one.
  - `errors?: Readonly<Partial<Record<PaymentCardPart, string>>>`: What is wrong, by the name of the field, shown below each.
  - `size?: FieldSize`: `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `numberLabel?: string`: Your own words for the field for the number.
  - `nameLabel?: string`: Your own words for the field for the name.
  - `expiryLabel?: string`: Your own words for the field for the expiry date.
  - `codeLabel?: string`: Your own words for the field for the security code.
  - `expiryHint?: string`: The hint in the empty field for the expiry date, such as `MM/YY`.
- `PaymentCardForm`: plus the props of `<div>`
  - `card?: Pick< PaymentCardProps, "accepted" | "color" | "marks" | "markTone" | "tilt" >`: How the card beside the fields looks, with the props of `PaymentCard`.
  - `value?: PaymentCardDetails | undefined`: The details of the card, where the app keeps them.
  - `defaultValue?: PaymentCardDetails`: The details of the card it begins with.
  - `onValueChange?: (value: PaymentCardDetails) => void`: Called with all details whenever one of them changes.
  - `onPartChange?: (part: PaymentCardPart | undefined) => void`: Called with the field that has the focus, to show the same on a `PaymentCard` beside it, or `undefined` without one.
  - `errors?: Readonly<Partial<Record<PaymentCardPart, string>>>`: What is wrong, by the name of the field, shown below each.
  - `size?: FieldSize`: `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `numberLabel?: string`: Your own words for the field for the number.
  - `nameLabel?: string`: Your own words for the field for the name.
  - `expiryLabel?: string`: Your own words for the field for the expiry date.
  - `codeLabel?: string`: Your own words for the field for the security code.
  - `expiryHint?: string`: The hint in the empty field for the expiry date, such as `MM/YY`.

Also exports: `emptyCard`.

## Types

- `PaymentCardDetails`: `{ number: string; name: string; expiry: string; code: string }`
- `PaymentCardPart`: `"number" | "name" | "expiry" | "code"`
- `FieldSize`: `"large" | "regular" | "small" | "compact"`
