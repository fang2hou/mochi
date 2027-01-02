# order-summary

What is bought and every part of its sum before one pays, also with the total from before a change.

Not for: a paid ticket or room (`booking-card`), or figures of a report (`stat-tile`).

```sh
npx @fang2hou/mochi@latest add order-summary
```

Files: `order-summary.tsx`, `order-summary.css`. Comes with: `part`, `price`, `text-morph`, `ui-text`.

## Components

- `OrderSummary`: plus the props of `<div>`
  - `items: readonly OrderItem[]`: What is bought, each with its name, its amount and, if you like, a note and a picture.
  - `parts?: readonly (readonly [name: string, amount: string])[]`: What is added and what comes off, as pairs of name and amount.
  - `total: string`: The total, as a text that is already written.
  - `before?: string`: The total before something changed. It stands struck beside the new one.
  - `note?: ReactNode`: Below the total, such as the points that come back later.
  - `totalLabel?: string`: Your own words for the name of the total.
  - `beforeLabel?: string`: Your own words for the former total, for a screen reader.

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
