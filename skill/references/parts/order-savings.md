# order-savings

Points, gift cards, and codes taken off an order one after another, each with what it takes off and what is left to pay; `PointsAmount` uses a part of the points. Stands between the order summary and `payment-method`.

Not for: calculating prices on a server; `takeOff` in `order-sums` is for display.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/order-savings
```

Files: `order-savings.tsx`, `order-savings.css`. Comes with: `button`, `collapsible`, `counted-amount`, `money-format`, `number-field`, `order-sums`, `part`, `press`, `slider`, `switch`, `text-morph`, `ui-text`.

## Components

- `OrderSavings`: `total: number`, `left: number`, `currency: string`, `locale?: string`, `totalLabel?: string`, `payLabel?: string`, `children: ReactNode`; plus the props of `<section>`
  - `left`: What is left to pay after all of them; `takeOff` works it out.
  - `children`: `OrderSaving` elements, in the order in which they are taken off.
- `OrderSaving`: `mark: ReactNode`, `name: ReactNode`, `note?: ReactNode`, `off: number`, `left: number`, `used?: boolean`, `onUsedChange?: (used: boolean) => void`, `disabled?: boolean`, `leftLabel?: string`, `children?: ReactNode`; plus the props of `<div>`
  - `mark`: The sign of what is used, an `Icon` of 20 or a mark.
  - `off`: What it takes off, and what is left to pay after it.
  - `used`: Whether it is used. Without `onUsedChange` there is no switch, for what is used and taken back in its own field.
  - `children`: How much of it is used, or the field for a code. It is open while it is used, or always without a switch.
- `PointsAmount`: `value: number`, `onValueChange: (value: number) => void`, `left: number`, `label?: string`, `allLabel?: string`, `unit?: string`, `balance: number`, `worth: number`, `step?: number`
  - `left`: What is left to pay before the points.
  - `worth`: What one point is worth, such as 1 for a yen or 0.01 for a cent.
  - `step`: They are used in such steps.

## Sample

```tsx
import { IdCard } from "lucide-react";
import { Icon } from "./icon";
import { OrderSaving, OrderSavings, PointsAmount } from "./order-savings";

<OrderSavings total={64} left={left} currency="USD" style={{ width: 400 }}>
  <OrderSaving
    mark={<Icon icon={IdCard} size={20} />}
    name="Juniper Points"
    note="1,240 available"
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
