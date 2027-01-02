# till-card

The shared behavior of `member-card` and `gift-card`: a slip with the code comes out from under the card, and the screen stays awake. `CardWallet` holds several and draws one out; with an `action` they stand in a pocket, without one the last lies there whole.

```sh
npx @fang2hou/mochi@latest add till-card
```

Files: `till-card.tsx`, `till-card.css`. Comes with: `card-face`, `feedback`, `icon`, `member-number`, `part`, `press`, `scan-code`, `ui-text`, `use-wake-lock`. npm: `lucide-react@^1.91.0`.

## Components

- `TillCard`: plus the props of `<div>`, `CardLook`
  - `value?: string`: Unique identifier for this card inside a `CardWallet`.
  - `open?: boolean`: The controlled open state of the code slip sliding out from beneath the card.
  - `defaultOpen?: boolean`: Shows the code slip initially, when uncontrolled.
  - `onOpenChange?: (open: boolean) => void`: Called with the new open state when the code slip slides out or retracts.
  - `codeNote?: ReactNode`: Helper text below the card number, such as a PIN or code refresh notice.
  - `copyLabel?: string`: Overrides the default label of the copy number button.
  - `copiedLabel?: string`: Overrides the default text for the copied confirmation state.
  - `color?: string`: The issuer brand color, automatically adjusted to preserve text contrast on the card.
  - `selected?: boolean`: Draws a selection border around the card.
  - `number: string`: The card number shown below the barcode or QR code, paired with a copy button.
  - `code?: string`: The raw payload encoded in the barcode or QR code when different from the visible card number.
  - `format?: ScanCodeFormat`: `bar` renders retail-compatible Code 128 for ASCII letters and digits; `qr` encodes arbitrary text.
  - `groups?: readonly number[]`: Digit grouping lengths for formatting the card number, such as `[4, 4, 4]`.
- `CardWallet`: plus the props of `<div>`
  - `value?: string | undefined`: The `value` of the currently pulled-out card, or `undefined` when all cards are tucked in.
  - `defaultValue?: string`: The `value` of the card pulled out initially, when uncontrolled.
  - `onValueChange?: (value: string | undefined) => void`: Called with the newly pulled-out card value, or `undefined` when returned to the wallet.
  - `action?: ReactNode`: Content on the front pocket, such as a button to link another card. Omit it to hide the pocket.
  - `label?: string`: Overrides the default accessible name.
  - `children: ReactNode`: Direct `MemberCard`, `GiftCard`, or `TillCard` children, each with a `value`.

## Types

- `ScanCodeFormat`: `"bar" | "qr"`
