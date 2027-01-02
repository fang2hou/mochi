# address-filled

Captures browser autofill values for address levels that do not have a dedicated text input of their own.

```sh
npx @fang2hou/mochi@latest add address-filled
```

Files: `address-filled.tsx`, `address-filled.css`.

## Components

- `AddressAutofill`
  - `autoComplete: string`: The browser autocomplete prefix, such as `shipping`, or `off` to omit the hidden autofill fields.
  - `withLine: boolean`: Includes the street number line in browser autofill when it does not have a dedicated field.
  - `onFill: (names: string, line: string) => void`: Called with the autofilled administrative place names and street number line from the browser.

Also exports: `tokenOf`.
