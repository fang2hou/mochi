# scan-code

Barcode (Code 128) or QR code for a scanner, dark on light in either color scheme.

Not for: a payment code that expires (`payment-code`).

```sh
npx @fang2hou/mochi@latest add scan-code
```

Files: `scan-code.tsx`, `scan-code.css`. Comes with: `bar-code`, `part`, `soft-code`, `ui-text`. npm: `uqr@^0.1.3`.

## Components

- `ScanCode`: plus the props of `<svg>`
  - `value: string`: The encoded string read by a scanner.
  - `format?: ScanCodeFormat`: `bar` renders retail-compatible Code 128 for ASCII letters and digits; `qr` encodes arbitrary text.
  - `label?: string`: Overrides the default text for the accessible name of the code.

## Types

- `ScanCodeFormat`: `"bar" | "qr"`
