# payment-method

One list of ways to pay whose selected row opens in place with what it needs, ordered by what is common in the locale, the rest behind one more line. A row has a plain icon; for the mark of a service pass one of `payment-marks`, or your own, with `mark`.

Not for: plain options (`radio-group`), or processing a payment.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/payment-method
```

Files: `payment-method.tsx`, `payment-method.css`. Comes with: `collapsible`, `icon`, `part`, `payment-order`, `press`, `radio-group`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `PaymentMethod`: `value: string`, `kind?: PaymentMethodKind`, `name?: ReactNode`, `note?: ReactNode`, `mark?: ReactNode`, `trailing?: ReactNode`, `disabled?: boolean`, `children?: ReactNode`; plus the props of `<div>`
  - `kind`: Gives it its name, its icon and its place in the list. Without it `name` and `mark` say what it is.
  - `mark`: A mark of `payment-marks`, one of your own, or a `PaymentCard` in `mini`. Without it stands a plain icon.
  - `trailing`: At the end of the row, such as a badge.
  - `children`: What it needs. It opens in the row once the row is chosen.
- `PaymentMethodList`: `value: string | undefined`, `onValueChange: (value: string) => void`, `shown?: number`, `byLocale?: boolean`, `locale?: string`, `label?: string`, `moreLabel?: string`, `disabled?: boolean`, `children: ReactNode`; plus the props of `<div>`
  - `shown`: How many stand in the list; the others wait under one more line.
  - `byLocale`: Off for an order of your own.
  - `children`: `PaymentMethod` elements, each directly.

## Types

- `PaymentMethodKind`: `"saved" | "card" | "apple-pay" | "google-pay" | "paypay" | "alipay" | "wechat-pay" | "bank" | "cash"`

## Sample

```tsx
import { ApplePayMark } from "./payment-marks";
import { PaymentMethod } from "./payment-method";

<PaymentMethod value="apple-pay" kind="apple-pay" mark={<ApplePayMark />}>
  Confirm the payment on your device.
</PaymentMethod>;
```
