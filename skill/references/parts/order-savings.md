# order-savings

Shows how promo codes, points, and gift cards reduce the amount due, with the deduction and remaining amount on each row. Use `PointsAmount` to choose how many points to apply, up to the amount usable on this order. Place it after the order summary and before `payment-method`.

Not for: calculating prices on a server; `takeOff` in `order-sums` is for display.

```sh
npx @fang2hou/mochi@latest add order-savings
```

Files: `order-savings.tsx`, `order-savings.css`. Comes with: `button`, `collapsible`, `counted-amount`, `money-format`, `number-field`, `order-sums`, `part`, `press`, `slider`, `switch`, `text-morph`, `ui-text`.

## Components

- `OrderSavings`: plus the props of `<section>`
  - `total: number`: The sum of the order before anything is taken off.
  - `left: number`: What is left to pay after all of them; `takeOff` works it out.
  - `currency: string`: The currency as a code such as `JPY` or `EUR`.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
  - `totalLabel?: string`: Your own words for the name of the sum.
  - `payLabel?: string`: Your own words for the name of what is left to pay.
  - `children: ReactNode`: The `OrderSaving` elements, in the order in which they are taken off.
- `OrderSaving`: plus the props of `<div>`
  - `mark: ReactNode`: The sign of what is used: an `Icon` of 20 px or a mark.
  - `name: ReactNode`: What is used, such as “Points” or the name of a gift card.
  - `note?: ReactNode`: A quiet line below the name, such as how much there is.
  - `off: number`: How much it takes off.
  - `left: number`: What is left to pay after it.
  - `used?: boolean`: Whether it is used. Without `onUsedChange` there is no switch.
  - `onUsedChange?: (used: boolean) => void`: Called with the new state when the switch is pressed. Without it the row has no switch.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `leftLabel?: string`: Your own words for what is left to pay, with `{amount}` in the place of the sum.
  - `trailing?: ReactNode`: At the end of the row in place of the switch, such as a button that takes it back.
  - `open?: boolean`: Shows `children`. Without it they show while the row is used, and always where there is no switch.
  - `children?: ReactNode`: How much of it is used, such as `PointsAmount`, or the field for a code.
- `PointsAmount`
  - `value: number`: How many points are used.
  - `onValueChange: (value: number) => void`: Called with the number of points whenever it changes.
  - `left: number`: What is left to pay before the points, which limits how many can be used.
  - `label?: string`: The name of the field, in place of the built-in one.
  - `allLabel?: string`: Your own words for the button that uses all points.
  - `unit?: string`: Your own words for the unit after the number of points.
  - `balance: number`: How many points there are.
  - `worth: number`: What one point is worth in the currency, such as 1 for a yen or 0.01 for a cent.
  - `step?: number`: The step in which points are used, such as 100.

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
