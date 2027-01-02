# address-filled

Captures browser autofill values for address levels that do not have a dedicated text input of their own.

```sh
npx @fang2hou/mochi@latest add address-filled
```

Files: `address-filled.tsx`, `address-filled.css`.

## Components

- `AddressAutofill`
  - `autoComplete: string`: What goes before the tokens for the browser, such as `shipping`; with `off` the fields are left out.
  - `withLine: boolean`: Lets the browser fill in the line with the number too, as long as that has no field of its own.
  - `onFill: (names: string, line: string) => void`: Called with the names of the places and the line with the number that the browser has filled in.

Also exports: `tokenOf`.
