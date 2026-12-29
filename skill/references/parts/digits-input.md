# digits-input

A field for a grouped number that keeps the caret in place while typing.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/digits-input
```

Files: `digits-input.tsx`. Comes with: `input`, `payment-number`, `use-joined-ref`.

## Components

- `DigitsInput`: `value: string`, `format: (digits: string) => string`, `read: (text: string) => string`, `onDigits: (digits: string) => void`; plus the props of Base UI `Input`
