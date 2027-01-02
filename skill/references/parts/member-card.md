# member-card

Member card of a points program or a single shop: points and their value, level and progress, or stamps to collect. A press draws its barcode or QR code out from under it; several go into the `CardWallet` of `till-card`. Neutral by default; name, color, and mark are props. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: a bank card (`payment-card`), or a copy of a real program’s card, whose design is protected.

```sh
npx @fang2hou/mochi@latest add member-card
```

Files: `member-card.tsx`, `member-card.css`. Comes with: `counted-amount`, `icon`, `money-format`, `part`, `payment-icons`, `small-mochi`, `till-card`, `ui-text`.

## Components

- `MemberCard`: plus the props of `<div>`, `CardLook`
  - `name: string`: The name of the programme or the shop.
  - `mark?: ReactNode`: The sign of the programme, or an `Icon` of what the shop sells.
  - `wordmark?: ReactNode`: The whole mark of a programme whose sign is its name. It stands in place of `name` and `mark`.
  - `background?: ReactNode`: The ground of the card: a `CardPattern`, an element, or the address of a picture, which is toned down.
  - `level?: ReactNode`: The level of the member, such as “Gold”.
  - `points?: number`: The points on the card, or whatever is counted, such as visits; then name it with `pointsLabel` and `unit`.
  - `unit?: string`: What is counted, after the figure, such as “points”.
  - `balance?: number`: The money on the card, in place of `points`.
  - `worth?: number`: What the points are worth in a shop, in the money of `currency`.
  - `currency?: string`: The currency as a code such as `JPY` or `EUR`.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
  - `next?: { readonly name: string; readonly left: string; readonly share: number; }`: The next level: its `name`, what is `left` in words, and the `share` reached from 0 to 1.
  - `stamps?: { readonly got: number; readonly of: number }`: The stamps collected (`got`) out of those needed (`of`).
  - `note?: ReactNode`: The line at the foot, such as a reward or when points expire.
  - `pointsLabel?: string`: Your own words for the name of the points.
  - `balanceLabel?: string`: Your own words for the name of the money on the card.
  - `worthLabel?: string`: Your own words for what the points are worth, with `{amount}` in the place of the sum.
  - `nextLabel?: string`: Your own words for the way to the next level, with `{left}` and `{name}` in it.
  - `stampsLabel?: string`: Your own words for the stamps for a screen reader, with `{got}` and `{of}` in it.
  - `value?: string`: Names the card in a `CardWallet`.
  - `open?: boolean`: Draws the slip with the code out from under the card, and back.
  - `defaultOpen?: boolean`: Shows the slip with the code at the beginning.
  - `onOpenChange?: (open: boolean) => void`: Called with the new state when the slip is drawn out or goes back.
  - `codeNote?: ReactNode`: A line below the number, such as a PIN or when the code changes.
  - `copyLabel?: string`: Your own words for the button that copies the number.
  - `copiedLabel?: string`: Your own words for the state once the number is copied.
  - `color?: string`: The colour of whoever gives out the card. It is toned so that what is written on the card can always be read.
  - `selected?: boolean`: Draws a line around the card that has been chosen.
  - `number: string`: The number of the card, below its code, with a button that copies it.
  - `code?: string`: What the code says, where that is not the number itself.
  - `format?: ScanCodeFormat`: `bar` is Code 128, which tills read, for Latin letters and digits. `qr` holds any text.
  - `groups?: readonly number[]`: How many digits of the number stand together, such as `[4, 4, 4]`.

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
