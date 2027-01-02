# payment-card

Draws a payment card in the library’s own style: mirrors a form as it is filled in and turns over for the security code, or shows a saved card by its last four digits (`last4`); `size="mini"` for a list row. While the number is unknown, the marks of the networks in `accepted` stand in a row in one color; the recognized one gets its colors. Pass your own marks with `marks`. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: collecting card data (use your payment provider’s hosted fields, and pass their network and focused field to `network` and `focus`), or a rechargeable travel card (`transit-card`).

```sh
npx @fang2hou/mochi@latest add payment-card
```

Files: `payment-card.tsx`, `payment-card.css`. Comes with: `card-face`, `part`, `payment-mark`, `payment-marks`, `payment-number`, `text-morph`, `ui-text`.

## Components

- `PaymentCard`: plus the props of `<div>`
  - `number?: string`: The number as far as it is known. A `•` stands for a digit nobody is shown.
  - `last4?: string`: The last four digits of a saved card, in place of `number`.
  - `name?: string`: The name of the holder, as it is printed on the card.
  - `expiry?: string`: The month and the year as four digits, such as `0828`.
  - `code?: string`: The security code. Only how many digits it has is shown.
  - `network?: PaymentNetwork`: The network of the card, such as `visa`. Without it it is read from the number.
  - `marks?: NetworkMarks`: Marks of your own in place of those that come along, all of them or some.
  - `markTone?: PaymentMarkTone`: `color` or `mono` for the marks. With `auto` they are quiet until the number names one of them.
  - `accepted?: readonly PaymentNetwork[]`: The networks you take. They stand in a row until the number says which it is; `[]` shows none.
  - `focus?: PaymentCardPart`: The field that is being filled in, which is lit. The card turns over for a code on its back.
  - `expired?: boolean`: Says on the card that it can no longer be used.
  - `expiryLabel?: string`: Your own words for the name of the expiry date.
  - `codeLabel?: string`: Your own words for the name of the security code.
  - `cardLabel?: string`: Your own words for the card, for a screen reader.
  - `expiredLabel?: string`: Your own words for a card that has expired.
  - `size?: "regular" | "mini"`: `mini` is a small card for a row of a list, without the details; `regular` fills its box.
  - `color?: string`: The colour of whoever gives out the card. It is toned so that what is written on the card can always be read.
  - `selected?: boolean`: Draws a line around the card that has been chosen.
  - `tilt?: boolean`: Lets the card lean a little towards the pointer. Turn it off in a list.
  - `color?: string`: The colour of whoever gives out the card. It is toned so that what is written on the card can always be read.
  - `selected?: boolean`: Draws a line around the card that has been chosen.
  - `tilt?: boolean`: Lets the card lean a little towards the pointer. Turn it off in a list.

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
