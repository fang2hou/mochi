# counted-amount

An amount or a count that counts to its new value.

```sh
npx @fang2hou/mochi@latest add counted-amount
```

Files: `counted-amount.tsx`. Comes with: `money-format`, `part`, `ui-text`, `use-count-up`.

## Components

- `CountedAmount`
  - `currency?: string`: ISO 4217 currency code such as `JPY` or `EUR`. Defaults to formatting as a plain number, such as points.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
  - `value: number`: Numeric amount; updates animate smoothly from the previous value.
  - `short?: boolean`: Omits trailing zero decimals on whole currency amounts, matching `formatMoney`.
  - `className?: string`: Adds CSS classes to the root element.
