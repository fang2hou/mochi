# payment-card

Draws a payment card in the library’s own style: mirrors a form as it is filled in and turns over for the security code, or shows a saved card by its last four digits (`last4`); `size="mini"` for a list row. While the number is unknown, the marks of the networks in `accepted` stand in a row in one color; the recognized one gets its colors. Pass your own marks with `marks`. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: collecting card data (use your payment provider’s hosted fields, and pass their network and focused field to `network` and `focus`), or a rechargeable travel card (`transit-card`).

```sh
npx @fang2hou/mochi@latest add payment-card
```

Files: `payment-card.tsx`, `payment-card.css`. Comes with: `card-face`, `part`, `payment-mark`, `payment-marks`, `payment-number`, `text-morph`, `ui-text`.

## Components

- `PaymentCard`: plus the props of `<div>`
  - `number?: string`: Known card digits, using `•` to mask hidden digits.
  - `last4?: string`: Last four digits of a saved card, used instead of `number`.
  - `name?: string`: Cardholder name as printed on the card.
  - `expiry?: string`: Four-digit expiration month and year, such as `0828`.
  - `code?: string`: Security code, rendered as masked dots matching its length.
  - `network?: PaymentNetwork`: Card network such as `visa`. Defaults to detecting the network from `number`.
  - `marks?: NetworkMarks`: Custom network logos overriding some or all built-in marks.
  - `markTone?: PaymentMarkTone`: `color` or `mono` network logos; `auto` keeps marks muted until the card number identifies one.
  - `accepted?: readonly PaymentNetwork[]`: Accepted card networks shown in a row until a network is detected, or `[]` to show none.
  - `focus?: PaymentCardPart`: Highlights the active field on the card. The card flips over when `code` is focused and the code is on its back.
  - `expired?: boolean`: Marks the card visually as expired.
  - `expiryLabel?: string`: Overrides the default text for the expiration date caption.
  - `codeLabel?: string`: Overrides the default text for the security code caption.
  - `cardLabel?: string`: Overrides the default text for the accessible description of the card.
  - `expiredLabel?: string`: Overrides the default text for the expired badge.
  - `size?: "regular" | "mini"`: The card scale: `mini` renders a compact thumbnail without details for list rows, while `regular` fills its container.
  - `color?: string`: The issuer brand color, automatically adjusted to preserve text contrast on the card.
  - `selected?: boolean`: Draws a selection border around the card.
  - `tilt?: boolean`: Tilts the card subtly toward the pointer on hover. Set to `false` inside lists.
  - `color?: string`: The issuer brand color, automatically adjusted to preserve text contrast on the card.
  - `selected?: boolean`: Draws a selection border around the card.
  - `tilt?: boolean`: Tilts the card subtly toward the pointer on hover. Set to `false` inside lists.

## Types

- `PaymentNetwork`: `"visa" | "mastercard" | "jcb" | "unionpay" | "amex" | "diners" | "discover"`
- `NetworkMarks`: `Readonly<Partial<Record<PaymentNetwork, ReactNode>>>`
- `PaymentMarkTone`: `"auto" | "color" | "mono"`
- `PaymentCardPart`: `"number" | "name" | "expiry" | "code"`

## Sample

```tsx
import { PaymentCard } from "./payment-card";

<PaymentCard
  number="••••••••••••••••"
  network="mastercard"
  name="Emma Clark"
  focus="expiry"
  style={{ width: 340 }}
/>;
```
