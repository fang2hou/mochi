# payment-code

QR code for paying by phone, with the time left and a button for a new one once it has expired.

```sh
npx @fang2hou/mochi@latest add payment-code
```

Files: `payment-code.tsx`, `payment-code.css`. Comes with: `announcement`, `button`, `icon`, `part`, `scan-code`, `time-format`, `ui-text`, `use-now`. npm: `lucide-react@^1.91.0`.

## Components

- `PaymentCode`: plus the props of `<div>`
  - `value: string`: What the code says, as the payment provider gives it.
  - `since: number`: When the code was made, in milliseconds since 1970.
  - `until: number`: Until when the code holds, in milliseconds since 1970. A bar shows how much of the time is left.
  - `onRenew?: () => void`: Called by the button that asks for a new code. Without it there is no button.
  - `children?: ReactNode`: Beside the code, such as what to do with it.
  - `label?: string`: Your own words for the code, for a screen reader.
  - `leftLabel?: string`: Your own words for the time that is left.
  - `overLabel?: string`: Your own words for the code that no longer holds.
  - `renewLabel?: string`: Your own words for the button that asks for a new code.
