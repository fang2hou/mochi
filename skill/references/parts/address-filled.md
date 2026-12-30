# address-filled

Captures browser autofill values for address levels that do not have a dedicated text input of their own.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz address-filled
```

Files: `address-filled.tsx`, `address-filled.css`.

## Components

- `AddressAutofill`: `autoComplete: string`, `withLine: boolean`, `onFill: (names: string, line: string) => void`
  - `withLine`: As long as the number has no field either.

Also exports: `tokenOf`.
