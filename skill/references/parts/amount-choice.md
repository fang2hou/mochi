# amount-choice

Round amounts of money to choose from, used by `transit-card` and for gift cards.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/amount-choice
```

Files: `amount-choice.tsx`, `amount-choice.css`. Comes with: `money-format`, `part`, `press`, `radio-group`, `ui-text`. npm: `@base-ui/react@^1.10.0`.

## Components

- `AmountChoice`: `sums: readonly number[]`, `value: number | undefined`, `onValueChange: (value: number) => void`, `most?: number`, `disabled?: boolean | undefined`, `currency: string`, `locale?: string`, `label: string`, `className?: string`, `style?: CSSProperties`
  - `most`: A larger sum cannot be chosen.
