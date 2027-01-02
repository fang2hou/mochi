# scan-code

Barcode (Code 128) or QR code for a scanner, dark on light in either color scheme.

Not for: a payment code that expires (`payment-code`).

```sh
npx @fang2hou/mochi@latest add scan-code
```

Files: `scan-code.tsx`, `scan-code.css`. Comes with: `bar-code`, `part`, `soft-code`, `ui-text`. npm: `uqr@^0.1.3`.

## Components

- `ScanCode`: plus the props of `<svg>`
  - `value: string`: What the scanner reads.
  - `format?: ScanCodeFormat`: `bar` is Code 128, which tills read, for Latin letters and digits. `qr` holds any text.
  - `label?: string`: Your own words for the code, for a screen reader.

## Types

- `ScanCodeFormat`: `"bar" | "qr"`
