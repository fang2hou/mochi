# price

What something costs: `before` for a former price, `from` for the least of several, `per` for a unit or a period. Screen readers hear which amount is which.

Not for: the sum of an order (`order-summary`), or a figure of a report (`stat-tile`).

```sh
npx @fang2hou/mochi@latest add price
```

Files: `price.tsx`, `price.css`. Comes with: `money-format`, `part`, `text-morph`, `ui-text`.

## Components

- `Price`: plus the props of `<span>`
  - `amount: number | string`: The price as a numeric value in `currency`, or as a preformatted string.
  - `currency?: string`: The ISO currency code, such as `JPY` or `EUR`.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
  - `before?: number | string | undefined`: The previous price, shown struck through beside the current one. Hidden when both prices match.
  - `from?: boolean`: Indicates that this is the lowest of several prices.
  - `per?: string`: The unit shown after the amount, such as “per month” or “per 100 g”.
  - `size?: "small" | "regular" | "large"`: Use `large` for a main page price, `regular` on a card, or `small` in a row.
  - `variants?: readonly Pick<PriceProps, "amount" | "before">[]`: All prices it shows in turn, such as one for each billing period. Reserves the height of the tallest.
  - `nowLabel?: string | undefined`: Overrides the default text for the current price. Read by screen readers.
  - `beforeLabel?: string | undefined`: Overrides the default text for the previous price. Read by screen readers.
  - `fromText?: string`: Overrides the default text for a starting price, with `{amount}` as the placeholder.

## Types

- `PriceProps`: `{ amount: number | string; currency?: string; locale?: string; before?: number | string | undefined; from?: boolean; per?: string; size?: "small" | "regular" | "large"; variants?: readonly Pick<PriceProps, "amount" | "before">[]; nowLabel?: string | undefined; beforeLabel?: string | undefined; fromText?: string }`

## Sample

```tsx
<Price amount={68} before={85} currency="USD" />
<Price amount={5.8} per="per 100 g" size="small" currency="USD" />
```
