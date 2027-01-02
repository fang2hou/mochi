# gift-card

Gift card with its message, balance, and expiry, whose code comes out at the till; the balance counts down when a part is used. `GiftCardDesignPicker` offers the designs, `radio-group` the sums.

Not for: a promo code (`redeem-code`).

```sh
npx @fang2hou/mochi@latest add gift-card
```

Files: `gift-card.tsx`, `gift-card.css`. Comes with: `card-face`, `counted-amount`, `icon`, `money-format`, `part`, `payment-icons`, `press`, `radio-group`, `small-mochi`, `till-card`, `ui-text`. npm: `@base-ui/react@^1.10.0`.

## Components

- `GiftCard`: plus the props of `<div>`, `CardLook`
  - `amount: number`: The original starting value loaded onto the gift card.
  - `balance?: number`: The remaining balance out of `amount`. Defaults to the full `amount`.
  - `currency: string`: The ISO currency code, such as `JPY` or `EUR`.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
  - `look?: GiftCardLook`: The decorative artwork on the card: `plain`, `mochi`, `ribbon`, or `dots`.
  - `name?: string`: The issuer or store name displayed on the card.
  - `mark?: ReactNode`: The issuer's logo or mark. Defaults to a generic gift card icon.
  - `from?: string`: The sender's name.
  - `message?: string`: A short personal message from the sender printed on the card.
  - `until?: ReactNode`: Formatted expiration text showing how long the card is valid.
  - `balanceLabel?: string`: Overrides the default text for the remaining balance label.
  - `ofLabel?: string`: Overrides the default text for the original amount, using `{amount}` for the value.
  - `fromLabel?: string`: Overrides the default text for the sender line, using `{name}` for the sender's name.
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
- `GiftCardDesignPicker`
  - `value: GiftCardLook`: The selected card artwork style.
  - `onValueChange: (value: GiftCardLook) => void`: Called with the next value whenever the selection changes.
  - `looks?: readonly GiftCardLook[]`: The available card artwork styles, displayed in the given order.
  - `color?: string`: The accent color applied to the preview thumbnails.
  - `label?: string`: Overrides the default accessible name.
  - `names?: Readonly<Partial<Record<GiftCardLook, string>>>`: Custom display names for the artwork styles, keyed by style name.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.

## Types

- `GiftCardLook`: `"plain" | "mochi" | "ribbon" | "dots"`

## Sample

```tsx
import { GiftCard } from "./gift-card";

<GiftCard
  look="ribbon"
  color="var(--color-danger)"
  name="Euclid Books"
  number="2907315560948217"
  amount={50}
  currency="USD"
  from="Maya"
  message="Happy birthday! Enjoy a good book."
  until="Valid through 12/31/2027"
  style={{ width: 360 }}
/>;
```
