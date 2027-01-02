# payment-method

One list of ways to pay whose selected row opens in place with what it needs. `kind` gives a row its name, icon, group, and place by what is common in the locale; `lastUsed` puts one first; the rest wait behind one more line, in groups when they are many. Pass the brand’s mark from `payment-marks`, `payment-marks-japan`, `payment-marks-china`, or `payment-marks-us` with `mark`; it stays in one color until hovered or selected (`markTone`). These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: plain options (`radio-group`), or processing a payment.

```sh
npx @fang2hou/mochi@latest add payment-method
```

Files: `payment-method.tsx`, `payment-method.css`. Comes with: `collapsible`, `icon`, `part`, `payment-icons`, `payment-mark`, `payment-order`, `press`, `radio-group`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `PaymentMethod`: plus the props of `<div>`
  - `value: string`: Identifier reported by the list when this payment method is selected.
  - `kind?: PaymentMethodKind`: Built-in payment method preset supplying a default label, icon, and sort rank; omit to specify `name` and `mark` manually.
  - `name?: ReactNode`: Custom display name overriding the preset label from `kind`.
  - `note?: ReactNode`: Muted subtitle below the name, such as a saved card's last four digits.
  - `mark?: ReactNode`: Brand mark, `mini` `PaymentCard`, or custom image. Defaults to the payment category icon.
  - `trailing?: ReactNode`: Trailing content at the end of the row, such as a badge.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `children?: ReactNode`: Additional inputs required by this method, such as card fields, expanded inline when selected.
- `PaymentMethodList`: plus the props of `<div>`
  - `value?: string | undefined`: The controlled selected payment method value.
  - `defaultValue?: string`: The initial input value, when uncontrolled.
  - `onValueChange?: (value: string) => void`: Called with the next value whenever the selection changes.
  - `name?: string`: The field name submitted with form data.
  - `required?: boolean`: Requires a value before the form can be submitted.
  - `shown?: number`: Number of methods shown initially before collapsing the rest behind an expand row.
  - `byLocale?: boolean`: Sorts methods common in the user's locale first; set to `false` to preserve child order.
  - `lastUsed?: string`: The `value` of the previously used method, pinned to the top with a badge.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
  - `label?: string`: Overrides the default accessible name.
  - `moreLabel?: string`: Overrides the default text for the row that reveals hidden payment methods.
  - `markTone?: PaymentMarkTone`: `color` or `mono` brand marks; `auto` reveals brand colors on hover and when selected.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `children: ReactNode`: The `PaymentMethod` items passed as direct children.

## Types

- `PaymentMethodKind`: `keyof typeof groups`
- `PaymentMarkTone`: `"auto" | "color" | "mono"`

## Sample

```tsx
import { PaymentCard } from "./payment-card";
import { PaymentMethod } from "./payment-method";

<PaymentMethod
  value="saved"
  kind="saved"
  mark={<PaymentCard size="mini" network="visa" last4="4242" />}
  name="Visa ending 4242"
  note="Expires 08/29"
/>;
```
