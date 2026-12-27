# payment-method

One list of ways to pay whose selected row opens in place with what it needs, ordered by what is common in the locale, the rest behind one more line. The marks of the wallets come along, in one color until hovered or selected (`markTone`); pass your own with `mark`. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: plain options (`radio-group`), or processing a payment.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/payment-method
```

Files: `payment-method.tsx`, `payment-method.css`. Comes with: `collapsible`, `icon`, `part`, `payment-mark`, `payment-marks`, `payment-marks-china`, `payment-marks-japan`, `payment-order`, `press`, `radio-group`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `PaymentMethod`: `value: string`, `kind?: PaymentMethodKind`, `name?: ReactNode`, `note?: ReactNode`, `mark?: ReactNode`, `trailing?: ReactNode`, `disabled?: boolean`, `children?: ReactNode`; plus the props of `<div>`
  - `kind`: Gives it its name, its icon and its place in the list. Without it `name` and `mark` say what it is.
  - `mark`: An icon or image of your own, or a `PaymentCard` in `mini`, in place of the usual one of the kind.
  - `trailing`: At the end of the row, such as a badge.
  - `children`: What it needs. It opens in the row once the row is chosen.
- `PaymentMethodList`: `value: string | undefined`, `onValueChange: (value: string) => void`, `shown?: number`, `byLocale?: boolean`, `locale?: string`, `label?: string`, `moreLabel?: string`, `markTone?: PaymentMarkTone`, `disabled?: boolean`, `children: ReactNode`; plus the props of `<div>`
  - `shown`: How many stand in the list; the others wait under one more line.
  - `byLocale`: Off for an order of your own.
  - `markTone`: By itself a mark has its colours under the pointer and once it is chosen, and is quiet otherwise.
  - `children`: `PaymentMethod` elements, each directly.

## Types

- `PaymentMethodKind`: `"saved" | "card" | "apple-pay" | "google-pay" | "paypal" | "paypay" | "alipay" | "wechat-pay" | "bank" | "cash"`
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
