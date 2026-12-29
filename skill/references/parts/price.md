# price

What something costs: `before` for a former price, `from` for the least of several, `per` for a unit or a period. Screen readers hear which amount is which.

Not for: the sum of an order (`order-summary`), or a figure of a report (`stat-tile`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz price
```

Files: `price.tsx`, `price.css`. Comes with: `money-format`, `part`, `text-morph`, `ui-text`.

## Components

- `Price`: `amount: number | string`, `currency?: string`, `locale?: string`, `before?: number | string | undefined`, `from?: boolean`, `per?: string`, `size?: "small" | "regular" | "large"`, `nowLabel?: string | undefined`, `beforeLabel?: string | undefined`, `fromText?: string`; plus the props of `<span>`
  - `amount`: In the currency, or as a text that is already written.
  - `currency`: A code such as `JPY` or `EUR`.
  - `before`: What it was. It stands struck beside the new one, and not at all where the two are the same.
  - `from`: It is the least of several.
  - `per`: What one gets for it, as one says it after the amount: "per month", "per 100 g".
  - `fromText`: With `{amount}` in the place of the amount.

## Sample

```tsx
<Price amount={68} before={85} currency="USD" />
<Price amount={5.8} per="per 100 g" size="small" currency="USD" />
```
