# digits-input

A field for a grouped number that keeps the caret in place while typing.

```sh
npx @fang2hou/mochi@latest add digits-input
```

Files: `digits-input.tsx`. Comes with: `input`, `payment-number`, `use-form-value`, `use-joined-ref`.

## Components

- `DigitsInput`: `value: string`, `format: (digits: string) => string`, `read: (text: string) => string`, `onDigits: (digits: string) => void`; plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
