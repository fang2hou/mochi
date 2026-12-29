# order-summary

What is bought and every part of its sum before one pays, also with the total from before a change.

Not for: a paid ticket or room (`booking-card`), or figures of a report (`stat-tile`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz order-summary
```

Files: `order-summary.tsx`, `order-summary.css`. Comes with: `part`, `price`, `text-morph`, `ui-text`.

## Components

- `OrderSummary`: `items: readonly OrderItem[]`, `parts?: readonly (readonly [name: string, amount: string])[]`, `total: string`, `before?: string`, `note?: ReactNode`, `totalLabel?: string`, `beforeLabel?: string`; plus the props of `<div>`
  - `parts`: What is added and what comes off, each by name.
  - `before`: What it was before something changed. It stands struck beside the new one.
  - `note`: Under the total: what comes back later, such as points.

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
