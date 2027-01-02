# payment-code

QR code for paying by phone, with the time left and a button for a new one once it has expired.

```sh
npx @fang2hou/mochi@latest add payment-code
```

Files: `payment-code.tsx`, `payment-code.css`. Comes with: `announcement`, `button`, `icon`, `part`, `scan-code`, `time-format`, `ui-text`, `use-now`. npm: `lucide-react@^1.91.0`.

## Components

- `PaymentCode`: plus the props of `<div>`
  - `value: string`: Raw payment payload string supplied by the payment provider.
  - `since: number`: Timestamp when the code was issued, in milliseconds since the Unix epoch.
  - `until: number`: Expiration timestamp in milliseconds since the Unix epoch, shown with a countdown progress bar.
  - `onRenew?: () => void`: Called when the refresh button is clicked to request a new code. Omit it to hide the button.
  - `children?: ReactNode`: Companion content placed beside the code, such as scan instructions.
  - `label?: string`: Overrides the default text for the accessible name of the code.
  - `leftLabel?: string`: Overrides the default text for the remaining validity time.
  - `overLabel?: string`: Overrides the default text for an expired code.
  - `renewLabel?: string`: Overrides the default label of the refresh code button.
