# transit-card

Rechargeable travel card with a balance that counts and the current trip as a line on the card; `TransitTrips` lists recent trips and `TransitTopUp` offers amounts. Neutral by default; name, color, and mark are props. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: a bank card (`payment-card`), or a copy of a real transit card, whose design is protected.

```sh
npx @fang2hou/mochi@latest add transit-card
```

Files: `transit-card.tsx`, `transit-card.css`. Comes with: `card-face`, `counted-amount`, `icon`, `list`, `money-format`, `part`, `radio-group`, `small-mochi`, `text-morph`, `time-format`, `ui-text`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `TransitCard`: plus the props of `<div>`
  - `balance: number`: How much money is on the card.
  - `trip?: TransitTrip`: The trip on the line of the card, from where one got on to where one got off.
  - `name?: string`: The name of the card.
  - `mark?: ReactNode`: The sign of whoever gives out the card.
  - `balanceLabel?: string`: Your own words for the name of what is on the card.
  - `ridingLabel?: string`: Your own words for the state while one is on the way.
  - `color?: string`: The colour of whoever gives out the card. It is toned so that what is written on the card can always be read.
  - `selected?: boolean`: Draws a line around the card that has been chosen.
  - `tilt?: boolean`: Lets the card lean a little towards the pointer. Turn it off in a list.
  - `color?: string`: The colour of whoever gives out the card. It is toned so that what is written on the card can always be read.
  - `selected?: boolean`: Draws a line around the card that has been chosen.
  - `tilt?: boolean`: Lets the card lean a little towards the pointer. Turn it off in a list.
  - `currency: string`: The currency as a code such as `JPY` or `EUR`.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
- `TransitTrips`
  - `entries: readonly TransitEntry[]`: The trips and top-ups, the latest first, each with its time and its amount.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Without it that of the reader holds, which a server does not know.
  - `label?: string`: The heading over the trips, in place of the built-in one.
  - `topUpLabel?: string`: Your own words for a sum that was put on the card.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
  - `currency: string`: The currency as a code such as `JPY` or `EUR`.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.
- `TransitTopUp`: plus the props of `<div>`
  - `sums: readonly number[]`: The sums to choose from.
  - `value: number`: The sum that is chosen.
  - `onValueChange: (value: number) => void`: Called with the sum when another one is chosen.
  - `balance: number`: How much money is on the card before.
  - `most?: number`: The most the card holds. A sum that would go beyond it cannot be chosen.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `sumsLabel?: string`: Your own words for the sums to choose from.
  - `afterLabel?: string`: Your own words for what the card will hold.
  - `currency: string`: The currency as a code such as `JPY` or `EUR`.
  - `locale?: string`: The language to write in, as a tag such as `en-GB`. Without it that of the page holds.

## Types

- `TransitTrip`: `{ from: string; to?: string }`
- `TransitEntry`: `{ id: string; kind: "ride" | "top-up" | "shop"; from?: string; to?: string; at: number; amount: number }`

## Sample

```tsx
import { TransitCard } from "./transit-card";

<TransitCard balance={18.4} currency="GBP" style={{ width: 340 }} />;
```
