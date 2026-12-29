# scan-code

Barcode (Code 128) or QR code for a scanner, dark on light in either color scheme.

Not for: a payment code that expires (`payment-code`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz scan-code
```

Files: `scan-code.tsx`, `scan-code.css`. Comes with: `bar-code`, `part`, `soft-code`, `ui-text`. npm: `uqr@^0.1.3`.

## Components

- `ScanCode`: `value: string`, `format?: ScanCodeFormat`, `label?: string`; plus the props of `<svg>`
  - `format`: `bar` is Code 128, which tills read; it holds plain Latin letters and digits.

## Types

- `ScanCodeFormat`: `"bar" | "qr"`
