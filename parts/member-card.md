# member-card

Member card of a points program or a single shop: points and their value, level and progress, or stamps to collect. A press draws its barcode or QR code out from under it; several go into the `CardWallet` of `till-card`. Neutral by default; name, color, and mark are props. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: a bank card (`payment-card`), or a copy of a real program’s card, whose design is protected.

```sh
npx @fang2hou/mochi@latest add member-card
```

Files: `member-card.tsx`, `member-card.css`. Comes with: `counted-amount`, `icon`, `money-format`, `part`, `payment-icons`, `small-mochi`, `till-card`, `ui-text`.

## Components

- `MemberCard`: plus the props of `<div>`, `CardLook`
  - `name: string`: The loyalty program or store name.
  - `mark?: ReactNode`: The program logo or an `Icon` representing the store.
  - `wordmark?: ReactNode`: Full brand wordmark rendered in place of both `name` and `mark`.
  - `background?: ReactNode`: Card background: a `CardPattern`, a custom element, or an image URL (automatically dimmed for legibility).
  - `level?: ReactNode`: The member's tier name, such as “Gold”.
  - `points?: number`: The point balance or other tracked count such as visits, paired with `pointsLabel` and `unit`.
  - `unit?: string`: Unit shown after the count, such as “points”.
  - `balance?: number`: Monetary balance displayed on the card instead of `points`.
  - `worth?: number`: Cash value of the points in the specified `currency`.
  - `currency?: string`: The ISO currency code, such as `JPY` or `EUR`.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
  - `next?: { readonly name: string; readonly left: string; readonly share: number; }`: Next tier progress: target tier `name`, remaining amount `left` in words, and progress `share` from 0 to 1.
  - `stamps?: { readonly got: number; readonly of: number }`: Stamp card progress, with stamps earned (`got`) out of the required total (`of`).
  - `note?: ReactNode`: Footer note, such as an available reward or point expiration date.
  - `pointsLabel?: string`: Overrides the default text for the points heading.
  - `balanceLabel?: string`: Overrides the default text for the card balance heading.
  - `worthLabel?: string`: Overrides the default text for the cash value of points, using `{amount}` for the sum.
  - `nextLabel?: string`: Overrides the default text for next-tier progress, using `{left}` and `{name}`.
  - `stampsLabel?: string`: Overrides the default text for the accessible stamp count, using `{got}` and `{of}`.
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

## Sample

```tsx
import { ShoppingBasket } from "lucide-react";
import { Icon } from "./icon";
import { MemberCard } from "./member-card";

<MemberCard
  value="market"
  name="Mabry's Market"
  mark={<Icon icon={ShoppingBasket} size={24} />}
  color="var(--color-success)"
  number="441820365517"
  points={1240}
  worth={12.4}
  currency="USD"
  note="200 points expire Jan 31"
/>;
```
