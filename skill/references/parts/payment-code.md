# payment-code

QR code for paying by phone, with the time left and a button for a new one once it has expired.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz payment-code
```

Files: `payment-code.tsx`, `payment-code.css`. Comes with: `announcement`, `button`, `icon`, `part`, `soft-code`, `time-format`, `ui-text`, `use-now`. npm: `lucide-react@^1.91.0`, `uqr@^0.1.3`.

## Components

- `PaymentCode`: `value: string`, `since: number`, `until: number`, `onRenew?: () => void`, `children?: ReactNode`, `label?: string`, `leftLabel?: string`, `overLabel?: string`, `renewLabel?: string`; plus the props of `<div>`
  - `value`: What the code says, as the payment provider gives it.
  - `since`: When it was made and until when it holds, in milliseconds.
  - `children`: Beside the code, such as what to do with it.
