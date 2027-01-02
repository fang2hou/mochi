# price-offers

One thing at several shops with shipping, tax, coupons and points, the lowest total first.

Not for: ways to pay (`payment-method`), or plans of a service (`radio-group`).

```sh
npx @fang2hou/mochi@latest add price-offers
```

Files: `price-offers.tsx`, `price-offers.css`. Comes with: `badge`, `end-prices`, `feedback`, `part`, `press`, `ui-text`, `use-form-value`. npm: `@base-ui/react@^1.10.0`.

## Components

- `PriceOffers`: plus the props of `<div>`
  - `label: string`: What is offered, for a screen reader.
  - `offers: readonly PriceOffer[]`: The shops with their price and what is added or comes off. The cheapest in the end stands first.
  - `format: (amount: number) => string`: Writes an amount, also one that comes off, with its minus.
  - `value?: string | null`: The offer that is chosen, or `null` for none. Without it the cheapest is at the beginning.
  - `defaultValue?: string`: The offer that is chosen at the beginning, in place of the cheapest.
  - `onValueChange?: (value: string) => void`: Called with the new value whenever it changes.
  - `name?: string`: The name under which the form sends the value.
  - `required?: boolean`: Has to be filled in before the form can be sent.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `itemLabel?: string`: Your own words for the price of the thing itself.
  - `cheapestText?: string`: Your own words for the badge on the cheapest one.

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
