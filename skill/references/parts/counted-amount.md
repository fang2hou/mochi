# counted-amount

An amount or a count that counts to its new value.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz counted-amount
```

Files: `counted-amount.tsx`. Comes with: `money-format`, `part`, `ui-text`, `use-count-up`.

## Components

- `CountedAmount`: `currency?: string`, `locale?: string`, `value: number`, `short?: boolean`, `className?: string`
  - `currency`: A code such as `JPY` or `EUR`. Without it the figure is a plain count, such as points.
  - `short`: As in `formatMoney`: a round sum without its cents.
