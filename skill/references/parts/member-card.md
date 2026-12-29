# member-card

Member card of a points program or a single shop: points and their value, level and progress, or stamps to collect. A press draws its barcode or QR code out from under it; several go into the `CardWallet` of `till-card`. Neutral by default; name, color, and mark are props. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: a bank card (`payment-card`), or a copy of a real program’s card, whose design is protected.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz member-card
```

Files: `member-card.tsx`, `member-card.css`. Comes with: `counted-amount`, `icon`, `money-format`, `part`, `payment-icons`, `small-mochi`, `till-card`, `ui-text`.

## Components

- `MemberCard`: `name: string`, `mark?: ReactNode`, `wordmark?: ReactNode`, `background?: ReactNode`, `level?: ReactNode`, `points?: number`, `unit?: string`, `balance?: number`, `worth?: number`, `currency?: string`, `locale?: string`, `next?: { readonly name: string; readonly left: string; readonly share: number; }`, `stamps?: { readonly got: number; readonly of: number }`, `note?: ReactNode`, `pointsLabel?: string`, `balanceLabel?: string`, `worthLabel?: string`, `nextLabel?: string`, `stampsLabel?: string`, `value?: string`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`, `codeNote?: ReactNode`, `copyLabel?: string`, `copiedLabel?: string`, `color?: string`, `selected?: boolean`, `number: string`, `code?: string`, `format?: ScanCodeFormat`, `groups?: readonly number[]`; plus the props of `<div>`, `CardLook`
  - `mark`: The sign of the programme, or an `Icon` of what the shop sells. Small in the head, it grows as the card comes out: an icon large and pale behind the figures, the mark of a brand whole and in its colours beside them.
  - `wordmark`: The whole mark of a programme whose sign is its name. It stands in the place of both, and the name is read out.
  - `background`: On the face under what is written: a `CardPattern`, an element, or the address of a picture, which is toned down. The mark stays small beside it.
  - `points`: Points, or whatever is counted, such as visits that are left; say so by `pointsLabel` and `unit`.
  - `balance`: Money that lies on the card, in the place of points.
  - `worth`: What the points are worth in a shop, in the money of `currency`.
  - `note`: The line at the foot, such as a reward or when points expire.
  - `worthLabel`: With `{amount}` in it.
  - `nextLabel`: With `{left}` and `{name}` in it.
  - `stampsLabel`: With `{got}` and `{of}` in it.
  - `value`: Names it in a `CardWallet`.
  - `codeNote`: A line below the number, such as a PIN or when the code changes.
  - `color`: The colour of whoever gives out the card, a token or their own. Only its hue and a part of its strength are taken, so what is written on the card can be read on either side.
  - `selected`: A line around the card that has been chosen.
  - `code`: What the code says where that is not the number itself.
  - `groups`: How the digits below it stand together.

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
