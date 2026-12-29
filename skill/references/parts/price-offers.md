# price-offers

One thing at several shops with shipping, tax, coupons and points, the lowest total first.

Not for: ways to pay (`payment-method`), or plans of a service (`alternatives`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz price-offers
```

Files: `price-offers.tsx`, `price-offers.css`. Comes with: `badge`, `end-prices`, `feedback`, `part`, `press`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`.

## Components

- `PriceOffers`: `label: string`, `offers: readonly PriceOffer[]`, `format: (amount: number) => string`, `value?: string | null`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `name?: string`, `required?: boolean`, `disabled?: boolean`, `itemLabel?: string`, `cheapestText?: string`; plus the props of `<div>`
  - `offers`: In any order: the cheapest in the end stands first.
  - `format`: How an amount is written; what comes off has its minus from here too.
  - `name`: The name in a form.

## Types

- `PriceOffer`: `{ value: string; shop: string; price: number; parts?: readonly OfferPart[]; note?: string; gone?: string }`
- `OfferPart`: `{ label: string; amount: number }`

## Sample

```tsx
import { PriceOffers } from "./price-offers";

<PriceOffers
  style={{ width: 460 }}
  label="Desk lamp across three stores"
  format={(amount) => (amount < 0 ? `−$${-amount}` : `$${amount}`)}
  offers={[
    {
      value: "lamp-store",
      shop: "Lamp & Co.",
      price: 42,
      note: "Arrives Friday",
    },
    {
      value: "home",
      shop: "Homewell",
      price: 45,
      note: "Arrives tomorrow",
    },
  ]}
/>;
```
