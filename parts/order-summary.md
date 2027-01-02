# order-summary

What is bought and every part of its sum before one pays, also with the total from before a change.

Not for: a paid ticket or room (`booking-card`), or figures of a report (`stat-tile`).

```sh
npx @fang2hou/mochi@latest add order-summary
```

Files: `order-summary.tsx`, `order-summary.css`. Comes with: `part`, `price`, `text-morph`, `ui-text`.

## Components

- `OrderSummary`: plus the props of `<div>`
  - `items: readonly OrderItem[]`: Line items purchased, each with a name, formatted price, and optional note and thumbnail.
  - `parts?: readonly (readonly [name: string, amount: string])[]`: Subtotal adjustments (charges and discounts) as `[name, amount]` string pairs.
  - `total: string`: Pre-formatted final total string.
  - `before?: string`: Previous formatted total shown struck through beside the updated total.
  - `note?: ReactNode`: Footer note below the total, such as points earned on the order.
  - `totalLabel?: string`: Overrides the default text for the total label.
  - `beforeLabel?: string`: Overrides the default text for the accessible label of the struck-through previous total.

## Types

- `OrderItem`: `{ id: string; name: string; note?: ReactNode; picture?: ReactNode; amount: string }`

## Sample

```tsx
import { OrderSummary } from "./order-summary";

<OrderSummary
  style={{ width: 400 }}
  items={[
    { id: "lamp", name: "Little Dome", note: "Sage, qty 1", amount: "$42" },
  ]}
  parts={[
    ["Shipping", "$3"],
    ["Sales tax", "$4"],
  ]}
  total="$49"
/>;
```
