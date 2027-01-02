# order-savings

Shows how promo codes, points, and gift cards reduce the amount due, with the deduction and remaining amount on each row. Use `PointsAmount` to choose how many points to apply, up to the amount usable on this order. Place it after the order summary and before `payment-method`.

Not for: calculating prices on a server; `takeOff` in `order-sums` is for display.

```sh
npx @fang2hou/mochi@latest add order-savings
```

Files: `order-savings.tsx`, `order-savings.css`. Comes with: `button`, `collapsible`, `counted-amount`, `money-format`, `number-field`, `order-sums`, `part`, `press`, `slider`, `switch`, `text-morph`, `ui-text`.

## Components

- `OrderSavings`: plus the props of `<section>`
  - `total: number`: Order subtotal before any discounts or credits are deducted.
  - `left: number`: Final amount left to pay after all deductions, as computed by `takeOff`.
  - `currency: string`: The ISO currency code, such as `JPY` or `EUR`.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
  - `totalLabel?: string`: Overrides the default text for the subtotal label.
  - `payLabel?: string`: Overrides the default text for the amount-due label.
  - `children: ReactNode`: The `OrderSaving` rows, ordered as each deduction is applied.
- `OrderSaving`: plus the props of `<div>`
  - `mark: ReactNode`: Leading 20 px `Icon` or brand mark for the payment credit or discount.
  - `name: ReactNode`: Name of the deduction source, such as “Points” or a gift card name.
  - `note?: ReactNode`: Muted subtitle below the name, such as the available balance.
  - `off: number`: Amount deducted by this item.
  - `left: number`: Remaining balance due after this deduction.
  - `used?: boolean`: Whether this deduction is applied; hides the toggle switch when `onUsedChange` is omitted.
  - `onUsedChange?: (used: boolean) => void`: Called with the new state when the row switch is toggled. Omit it to hide the switch.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `leftLabel?: string`: Overrides the default text for the remaining balance due, using `{amount}` for the sum.
  - `trailing?: ReactNode`: Custom trailing element rendered instead of the switch, such as a remove button.
  - `open?: boolean`: Controls visibility of `children`. Defaults to open while applied, or always open when there is no switch.
  - `children?: ReactNode`: Expanded controls configuring how much to apply, such as `PointsAmount` or a code input.
- `PointsAmount`
  - `value: number`: Number of points currently redeemed.
  - `onValueChange: (value: number) => void`: Called with the redeemed point count whenever it changes.
  - `left: number`: Remaining order balance before points, capping the maximum points that can be applied.
  - `label?: string`: Overrides the default accessible label of the points input.
  - `allLabel?: string`: Overrides the default label of the use-all-points button.
  - `unit?: string`: Overrides the default text for the unit shown after the point count.
  - `balance: number`: Total available point balance.
  - `worth: number`: Currency value of a single point, such as 1 for yen or 0.01 for cents.
  - `step?: number`: Increment step in which points can be redeemed, such as 100.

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
