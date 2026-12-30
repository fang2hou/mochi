# order-savings

Shows how promo codes, points, and gift cards reduce the amount due, with the deduction and remaining amount on each row. Use `PointsAmount` to choose how many points to apply, up to the amount usable on this order. Place it after the order summary and before `payment-method`.

Not for: calculating prices on a server; `takeOff` in `order-sums` is for display.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz order-savings
```

Files: `order-savings.tsx`, `order-savings.css`. Comes with: `button`, `collapsible`, `counted-amount`, `money-format`, `number-field`, `order-sums`, `part`, `press`, `slider`, `switch`, `text-morph`, `ui-text`.

## Components

- `OrderSavings`: `total: number`, `left: number`, `currency: string`, `locale?: string`, `totalLabel?: string`, `payLabel?: string`, `children: ReactNode`; plus the props of `<section>`
  - `left`: What is left to pay after all of them; `takeOff` works it out.
  - `children`: `OrderSaving` elements, in the order in which they are taken off.
- `OrderSaving`: `mark: ReactNode`, `name: ReactNode`, `note?: ReactNode`, `off: number`, `left: number`, `used?: boolean`, `onUsedChange?: (used: boolean) => void`, `disabled?: boolean`, `leftLabel?: string`, `trailing?: ReactNode`, `open?: boolean`, `children?: ReactNode`; plus the props of `<div>`
  - `mark`: The sign of what is used, an `Icon` of 20 or a mark. It stands in one column with those of a `PaymentMethodList`.
  - `off`: What it takes off, and what is left to pay after it.
  - `used`: Whether it is used. Without `onUsedChange` there is no switch.
  - `trailing`: At the end of the row in the place of the switch, such as a button that takes it back.
  - `open`: Whether `children` are seen. By itself while it is used, or always without a switch.
  - `children`: How much of it is used, or the field for a code.
- `PointsAmount`: `value: number`, `onValueChange: (value: number) => void`, `left: number`, `label?: string`, `allLabel?: string`, `unit?: string`, `balance: number`, `worth: number`, `step?: number`
  - `left`: What is left to pay before the points.
  - `worth`: What one point is worth, such as 1 for a yen or 0.01 for a cent.
  - `step`: They are used in such steps.

## Sample

```tsx
import { Icon } from "./icon";
import { OrderSaving, OrderSavings, PointsAmount } from "./order-savings";

<OrderSavings total={64} left={left} currency="USD" style={{ width: 400 }}>
  <OrderSaving
    mark={<Icon icon={MemberCardIcon} size={20} />}
    name="Mabry's Points"
    note="Balance 1,240"
    off={saving?.off ?? 0}
    left={left}
    used={isUsed}
    onUsedChange={setIsUsed}
  >
    <PointsAmount
      balance={1240}
      worth={0.01}
      step={20}
      value={points}
      onValueChange={setPoints}
      left={64}
    />
  </OrderSaving>
</OrderSavings>;
```
