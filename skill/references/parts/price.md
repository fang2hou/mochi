# price

What something costs: `before` for a former price, `from` for the least of several, `per` for a unit or a period. Screen readers hear which amount is which.

Not for: the sum of an order (`order-summary`), or a figure of a report (`stat-tile`).

```sh
npx @fang2hou/mochi@latest add price
```

Files: `price.tsx`, `price.css`. Comes with: `money-format`, `part`, `text-morph`, `ui-text`.

## Components

- `Price`: plus the props of `<span>`
  - `amount: number | string`: The price as a number in the `currency`, or as a text that is already written.
  - `currency?: string`: The currency as a code such as `JPY` or `EUR`.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
  - `before?: number | string | undefined`: The former price, which stands struck beside the new one. Nothing is shown where the two are the same.
  - `from?: boolean`: Says that it is the lowest of several prices.
  - `per?: string`: What one gets for it, after the amount: “per month”, “per 100 g”.
  - `size?: "small" | "regular" | "large"`: `large` for the price of a page, `regular` for a card, `small` for a row.
  - `variants?: readonly Pick<PriceProps, "amount" | "before">[]`: Every price it shows in turn, as with a switch of the period. It keeps the height of the tallest.
  - `nowLabel?: string | undefined`: Your own words for the price of now, for a screen reader.
  - `beforeLabel?: string | undefined`: Your own words for the former price, for a screen reader.
  - `fromText?: string`: Your own words for a lowest price, with `{amount}` in the place of the amount.

## Types

- `PriceProps`: `{ amount: number | string; currency?: string; locale?: string; before?: number | string | undefined; from?: boolean; per?: string; size?: "small" | "regular" | "large"; variants?: readonly Pick<PriceProps, "amount" | "before">[]; nowLabel?: string | undefined; beforeLabel?: string | undefined; fromText?: string }`

## Sample

```tsx
<Price amount={68} before={85} currency="USD" />
<Price amount={5.8} per="per 100 g" size="small" currency="USD" />
```
