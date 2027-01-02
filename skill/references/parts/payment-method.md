# payment-method

One list of ways to pay whose selected row opens in place with what it needs. `kind` gives a row its name, icon, group, and place by what is common in the locale; `lastUsed` puts one first; the rest wait behind one more line, in groups when they are many. Pass the brand’s mark from `payment-marks`, `payment-marks-japan`, `payment-marks-china`, or `payment-marks-us` with `mark`; it stays in one color until hovered or selected (`markTone`). These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: plain options (`radio-group`), or processing a payment.

```sh
npx @fang2hou/mochi@latest add payment-method
```

Files: `payment-method.tsx`, `payment-method.css`. Comes with: `collapsible`, `icon`, `part`, `payment-icons`, `payment-mark`, `payment-order`, `press`, `radio-group`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `PaymentMethod`: plus the props of `<div>`
  - `value: string`: The value the list reports once this way to pay is chosen.
  - `kind?: PaymentMethodKind`: A common way to pay, which gives the row its name, its icon and its place in the list. Without it `name` and `mark` say what it is.
  - `name?: ReactNode`: The name of the way to pay, in place of the built-in one of its `kind`.
  - `note?: ReactNode`: A quiet line below the name, such as the last digits of a card.
  - `mark?: ReactNode`: The mark of the brand, a `PaymentCard` in `mini`, or an image of your own. Without it the icon of the group stands there.
  - `trailing?: ReactNode`: At the end of the row, such as a badge.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `children?: ReactNode`: What this way needs, such as the fields of a card. It opens in the row once the row is chosen.
- `PaymentMethodList`: plus the props of `<div>`
  - `value?: string | undefined`: The way to pay that is chosen, where the app keeps it.
  - `defaultValue?: string`: The value it begins with; from then on it keeps it itself.
  - `onValueChange?: (value: string) => void`: Called with the new value whenever it changes.
  - `name?: string`: The name under which the form sends the value.
  - `required?: boolean`: Has to be filled in before the form can be sent.
  - `shown?: number`: How many stand in the list at once. The others wait under one more line.
  - `byLocale?: boolean`: Puts first what is usual in the country of the reader. Turn it off for an order of your own.
  - `lastUsed?: string`: The `value` of the one used last time. It stands first and says so.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `moreLabel?: string`: Your own words for the line that shows the others.
  - `markTone?: PaymentMarkTone`: `color` or `mono` for the marks. With `auto` they show their colours under the pointer and once chosen.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `children: ReactNode`: The `PaymentMethod` elements, each as a direct child.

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
