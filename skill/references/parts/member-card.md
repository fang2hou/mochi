# member-card

Member card of a points program or a single shop: points and their value, level and progress, or stamps to collect. A press draws its barcode or QR code out from under it; several go into the `CardWallet` of `till-card`. Neutral by default; name, color, and mark are props. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: a bank card (`payment-card`), or a copy of a real program’s card, whose design is protected.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/member-card
```

Files: `member-card.tsx`, `member-card.css`. Comes with: `counted-amount`, `icon`, `money-format`, `part`, `payment-icons`, `small-mochi`, `till-card`, `ui-text`.

## Components

- `MemberCard`: `name: string`, `mark?: ReactNode`, `wordmark?: ReactNode`, `level?: ReactNode`, `points?: number`, `worth?: number`, `currency?: string`, `locale?: string`, `next?: { readonly name: string; readonly left: string; readonly share: number; }`, `stamps?: { readonly got: number; readonly of: number }`, `note?: ReactNode`, `pointsLabel?: string`, `worthLabel?: string`, `nextLabel?: string`, `stampsLabel?: string`, `value?: string`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`, `codeNote?: ReactNode`, `copyLabel?: string`, `copiedLabel?: string`, `color?: string`, `selected?: boolean`, `tilt?: boolean`, `color?: string`, `selected?: boolean`, `tilt?: boolean`, `number: string`, `code?: string`, `format?: ScanCodeFormat`, `groups?: readonly number[]`; plus the props of `<div>`
  - `mark`: The sign of the programme. Without one a neutral card stands in its place.
  - `wordmark`: The whole mark of a programme whose sign is its name. It stands in the place of both, and the name is read out.
  - `worth`: What the points are worth in a shop, in the money of `currency`.
  - `note`: The line at the foot, such as a reward or when points expire.
  - `worthLabel`: With `{amount}` in it.
  - `nextLabel`: With `{left}` and `{name}` in it.
  - `stampsLabel`: With `{got}` and `{of}` in it.
  - `value`: Names it in a `CardWallet`.
  - `codeNote`: A line below the number, such as a PIN or when the code changes.
  - `color`: The colour of whoever gives out the card, a token or their own. Only its hue and a part of its strength are taken, so what is written on the card can be read on either side.
  - `selected`: A line around the card that has been chosen.
  - `tilt`: Leans a little towards the pointer. Off in a list.
  - `color`: The colour of whoever gives out the card, a token or their own. Only its hue and a part of its strength are taken, so what is written on the card can be read on either side.
  - `selected`: A line around the card that has been chosen.
  - `tilt`: Leans a little towards the pointer. Off in a list.
  - `code`: What the code says where that is not the number itself.
  - `groups`: How the digits below it stand together.

## Sample

```tsx
import { MemberCard } from "./member-card";

<MemberCard
  value="first"
  name="Juniper Points"
  color="var(--color-warning)"
  number="000012345678901"
  points={1240}
  worth={12.4}
  currency="USD"
  note="120 points expire Jan 31"
/>;
```
