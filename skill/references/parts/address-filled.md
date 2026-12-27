# address-filled

Captures browser autofill values for address levels that do not have a dedicated text input of their own.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/address-filled
```

Files: `address-filled.tsx`, `address-filled.css`.

## Components

- `AddressFilled`: `autoComplete: string`, `withLine: boolean`, `onFill: (names: string, line: string) => void`
  - `withLine`: As long as the number has no field either.

Also exports: `tokenOf`.
