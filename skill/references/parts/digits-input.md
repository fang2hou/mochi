# digits-input

A field for a grouped number that keeps the caret in place while typing.

```sh
npx @fang2hou/mochi@latest add digits-input
```

Files: `digits-input.tsx`. Comes with: `input`, `payment-number`, `use-form-value`, `use-joined-ref`.

## Components

- `DigitsInput`: plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `value: string`: The digits alone, as the app keeps them.
  - `format: (digits: string) => string`: Writes the digits as they are seen, such as in groups of four.
  - `read: (text: string) => string`: Reads the digits out of what was typed or pasted.
  - `onDigits: (digits: string) => void`: Called with the digits alone whenever they change.
