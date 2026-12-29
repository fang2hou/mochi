# amount-choice

Round amounts of money to choose from, used by `transit-card` and for gift cards.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz amount-choice
```

Files: `amount-choice.tsx`, `amount-choice.css`. Comes with: `money-format`, `part`, `radio-group`, `ui-text`.

## Components

- `AmountChoice`: `sums: readonly number[]`, `value: number | undefined`, `onValueChange: (value: number) => void`, `most?: number`, `disabled?: boolean | undefined`, `currency: string`, `locale?: string`, `label: string`, `className?: string`, `style?: CSSProperties`
  - `most`: A larger sum cannot be chosen.
