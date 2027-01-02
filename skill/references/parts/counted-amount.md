# counted-amount

An amount or a count that counts to its new value.

```sh
npx @fang2hou/mochi@latest add counted-amount
```

Files: `counted-amount.tsx`. Comes with: `money-format`, `part`, `ui-text`, `use-count-up`.

## Components

- `CountedAmount`
  - `currency?: string`: A code such as `JPY` or `EUR`. Without it the figure is a plain count, such as points.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
  - `value: number`: The amount. When it changes, the figure counts to it.
  - `short?: boolean`: Leaves out the cents of a round sum, as in `formatMoney`.
  - `className?: string`: Adds classes to its outermost element.
