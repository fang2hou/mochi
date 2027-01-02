# price-offers

One thing at several shops with shipping, tax, coupons and points, the lowest total first.

Not for: ways to pay (`payment-method`), or plans of a service (`radio-group`).

```sh
npx @fang2hou/mochi@latest add price-offers
```

Files: `price-offers.tsx`, `price-offers.css`. Comes with: `badge`, `end-prices`, `feedback`, `part`, `press`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`.

## Components

- `PriceOffers`: plus the props of `<div>`
  - `label: string`: The accessible name describing what is offered.
  - `offers: readonly PriceOffer[]`: The stores with their base prices, fees, and discounts. Put the lowest final price first.
  - `format: (amount: number) => string`: Formats an amount, including discounts with their minus sign.
  - `value?: string | null`: The selected offer, or `null` for none. Defaults to the cheapest offer initially.
  - `defaultValue?: string`: The initial selected offer when uncontrolled, instead of the cheapest one.
  - `onValueChange?: (value: string) => void`: Called with the next value whenever the selection changes.
  - `name?: string`: The field name submitted with form data.
  - `required?: boolean`: Requires a value before the form can be submitted.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `itemLabel?: string`: Overrides the default text for the base item price.
  - `cheapestText?: string`: Overrides the default text for the badge on the cheapest offer.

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
