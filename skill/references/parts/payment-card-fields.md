# payment-card-fields

Fields for card number, expiry, security code, and name (`PaymentCardFields`), or together with the card (`PaymentCardForm`). Groups digits by network; stores and sends nothing.

Not for: a production checkout: card data belongs in the hosted fields of your payment provider.

```sh
npx @fang2hou/mochi@latest add payment-card-fields
```

Files: `payment-card-fields.tsx`, `payment-card-fields.css`. Comes with: `digits-input`, `field`, `field-box`, `input`, `part`, `payment-card`, `payment-number`, `ui-text`, `use-form-value`, `use-joined-ref`.

## Components

- `PaymentCardFields`: plus the props of `<div>`
  - `value?: PaymentCardDetails | undefined`: The controlled payment card field values.
  - `defaultValue?: PaymentCardDetails`: The initial payment card field values, when uncontrolled.
  - `onValueChange?: (value: PaymentCardDetails) => void`: Called with the complete card details object whenever any field changes.
  - `onPartChange?: (part: PaymentCardPart | undefined) => void`: Called with the currently focused field key to highlight it on a companion `PaymentCard`, or `undefined` on blur.
  - `errors?: Readonly<Partial<Record<PaymentCardPart, string>>>`: Validation error messages keyed by card field name and displayed beneath each input.
  - `size?: FieldSize`: Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and tables.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `numberLabel?: string`: Overrides the default text for the card number field label.
  - `nameLabel?: string`: Overrides the default text for the cardholder name field label.
  - `expiryLabel?: string`: Overrides the default text for the expiration date field label.
  - `codeLabel?: string`: Overrides the default text for the security code field label.
  - `expiryHint?: string`: Placeholder format hint inside the empty expiration date field, such as `MM/YY`.
- `PaymentCardForm`: plus the props of `<div>`
  - `card?: Pick< PaymentCardProps, "accepted" | "color" | "marks" | "markTone" | "tilt" >`: Visual options forwarded to the companion `PaymentCard` preview.
  - `value?: PaymentCardDetails | undefined`: The controlled payment card field values.
  - `defaultValue?: PaymentCardDetails`: The initial payment card field values, when uncontrolled.
  - `onValueChange?: (value: PaymentCardDetails) => void`: Called with the complete card details object whenever any field changes.
  - `onPartChange?: (part: PaymentCardPart | undefined) => void`: Called with the currently focused field key to highlight it on a companion `PaymentCard`, or `undefined` on blur.
  - `errors?: Readonly<Partial<Record<PaymentCardPart, string>>>`: Validation error messages keyed by card field name and displayed beneath each input.
  - `size?: FieldSize`: Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and tables.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `numberLabel?: string`: Overrides the default text for the card number field label.
  - `nameLabel?: string`: Overrides the default text for the cardholder name field label.
  - `expiryLabel?: string`: Overrides the default text for the expiration date field label.
  - `codeLabel?: string`: Overrides the default text for the security code field label.
  - `expiryHint?: string`: Placeholder format hint inside the empty expiration date field, such as `MM/YY`.

Also exports: `emptyCard`.

## Types

- `PaymentCardDetails`: `{ number: string; name: string; expiry: string; code: string }`
- `PaymentCardPart`: `"number" | "name" | "expiry" | "code"`
- `FieldSize`: `"large" | "regular" | "small" | "compact"`
