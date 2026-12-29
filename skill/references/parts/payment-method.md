# payment-method

One list of ways to pay whose selected row opens in place with what it needs. `kind` gives a row its name, icon, group, and place by what is common in the locale; `lastUsed` puts one first; the rest wait behind one more line, in groups when they are many. Pass the brand’s mark from `payment-marks`, `payment-marks-japan`, `payment-marks-china`, or `payment-marks-us` with `mark`; it stays in one color until hovered or selected (`markTone`). These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: plain options (`radio-group`), or processing a payment.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz payment-method
```

Files: `payment-method.tsx`, `payment-method.css`. Comes with: `collapsible`, `icon`, `part`, `payment-icons`, `payment-mark`, `payment-order`, `press`, `radio-group`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `PaymentMethod`: `value: string`, `kind?: PaymentMethodKind`, `name?: ReactNode`, `note?: ReactNode`, `mark?: ReactNode`, `trailing?: ReactNode`, `disabled?: boolean`, `children?: ReactNode`; plus the props of `<div>`
  - `kind`: Gives it its name, its icon, its group and its place in the list. Without it `name` and `mark` say what it is.
  - `mark`: The mark of the brand from `payment-marks` and its neighbours, a `PaymentCard` in `mini`, or an image of your own. Without it stands the icon of the group.
  - `trailing`: At the end of the row, such as a badge.
  - `children`: What it needs. It opens in the row once the row is chosen.
- `PaymentMethodList`: `value?: string | undefined`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `name?: string`, `required?: boolean`, `shown?: number`, `byLocale?: boolean`, `lastUsed?: string`, `locale?: string`, `label?: string`, `moreLabel?: string`, `markTone?: PaymentMarkTone`, `disabled?: boolean`, `children: ReactNode`; plus the props of `<div>`
  - `name`: The name in a form.
  - `shown`: How many stand in the list; the others wait under one more line.
  - `byLocale`: Off for an order of your own.
  - `lastUsed`: The `value` of the one used last time. It stands first and says so.
  - `markTone`: By itself a mark has its colours under the pointer and once it is chosen, and is quiet otherwise.
  - `children`: `PaymentMethod` elements, each directly.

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
