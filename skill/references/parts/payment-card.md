# payment-card

Draws a payment card in the library’s own style: mirrors a form as it is filled in and turns over for the security code, or shows a saved card by its last four digits (`last4`); `size="mini"` for a list row. While the number is unknown, the marks of the networks in `accepted` stand in a row in one color; the recognized one gets its colors. Pass your own marks with `marks`. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: collecting card data (use your payment provider’s hosted fields, and pass their network and focused field to `network` and `focus`), or a rechargeable travel card (`transit-card`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz payment-card
```

Files: `payment-card.tsx`, `payment-card.css`. Comes with: `card-face`, `part`, `payment-mark`, `payment-marks`, `payment-number`, `text-morph`, `ui-text`.

## Components

- `PaymentCard`: `number?: string`, `last4?: string`, `name?: string`, `expiry?: string`, `code?: string`, `network?: PaymentNetwork`, `marks?: NetworkMarks`, `markTone?: PaymentMarkTone`, `accepted?: readonly PaymentNetwork[]`, `focus?: PaymentCardPart`, `expired?: boolean`, `expiryLabel?: string`, `codeLabel?: string`, `cardLabel?: string`, `expiredLabel?: string`, `size?: "regular" | "mini"`, `color?: string`, `selected?: boolean`, `tilt?: boolean`, `color?: string`, `selected?: boolean`, `tilt?: boolean`; plus the props of `<div>`
  - `number`: As far as it is known. A `•` stands for a digit nobody is shown.
  - `last4`: The last four digits of a saved card, in place of `number`.
  - `expiry`: Month and year as four digits.
  - `code`: Only how many digits it has is shown.
  - `network`: Without it the network is read from the number.
  - `marks`: Your own in place of those that come along, all of them or some.
  - `markTone`: By itself the marks stand in one quiet colour until the number names one of them.
  - `accepted`: Those you take. They stand in a row until the number says which it is; `[]` for none.
  - `focus`: Where the form is being filled in. The card turns over for a code on its back.
  - `color`: The colour of whoever gives out the card, a token or their own. Only its hue and a part of its strength are taken, so what is written on the card can be read on either side.
  - `selected`: A line around the card that has been chosen.
  - `tilt`: Leans a little towards the pointer. Off in a list.
  - `color`: The colour of whoever gives out the card, a token or their own. Only its hue and a part of its strength are taken, so what is written on the card can be read on either side.
  - `selected`: A line around the card that has been chosen.
  - `tilt`: Leans a little towards the pointer. Off in a list.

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
