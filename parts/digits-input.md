# digits-input

A field for a grouped number that keeps the caret in place while typing.

```sh
npx @fang2hou/mochi@latest add digits-input
```

Files: `digits-input.tsx`. Comes with: `input`, `payment-number`, `use-form-value`, `use-joined-ref`.

## Components

- `DigitsInput`: plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `value: string`: The controlled raw digits.
  - `format: (digits: string) => string`: Formats the raw digits for display, such as grouping by four.
  - `read: (text: string) => string`: Extracts the raw digits from typed or pasted text.
  - `onDigits: (digits: string) => void`: Called with the raw digits whenever they change.
