# transit-card

Rechargeable travel card with a balance that counts and the current trip as a line on the card; `TransitTrips` lists recent trips and `TransitTopUp` offers amounts. Neutral by default; name, color, and mark are props. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: a bank card (`payment-card`), or a copy of a real transit card, whose design is protected.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/transit-card
```

Files: `transit-card.tsx`, `transit-card.css`. Comes with: `card-face`, `icon`, `list`, `money-format`, `part`, `press`, `radio-group`, `small-mochi`, `text-morph`, `time-format`, `ui-text`, `use-count-up`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `CountedAmount`: `value: number`, `className?: string`, `currency: string`, `locale?: string`
  - `currency`: A code such as `JPY` or `EUR`.
- `TransitCard`: `balance: number`, `trip?: TransitTrip`, `name?: string`, `mark?: ReactNode`, `balanceLabel?: string`, `ridingLabel?: string`, `color?: string`, `selected?: boolean`, `tilt?: boolean`, `color?: string`, `selected?: boolean`, `tilt?: boolean`, `currency: string`, `locale?: string`; plus the props of `<div>`
  - `trip`: The line on the card is this trip: it begins where one got on and ends where one got off.
  - `mark`: The sign of whoever gives out the card. The cards of real networks are protected, so none is drawn here.
  - `color`: The colour of whoever gives out the card, a token or their own. Only its hue and a part of its strength are taken, so what is written on the card can be read on either side.
  - `selected`: A line around the card that has been chosen.
  - `tilt`: Leans a little towards the pointer. Off in a list.
  - `color`: The colour of whoever gives out the card, a token or their own. Only its hue and a part of its strength are taken, so what is written on the card can be read on either side.
  - `selected`: A line around the card that has been chosen.
  - `tilt`: Leans a little towards the pointer. Off in a list.
  - `currency`: A code such as `JPY` or `EUR`.
- `TransitTrips`: `entries: readonly TransitEntry[]`, `label?: string`, `topUpLabel?: string`, `className?: string`, `style?: CSSProperties`, `currency: string`, `locale?: string`
  - `currency`: A code such as `JPY` or `EUR`.
- `TransitTopUp`: `sums: readonly number[]`, `value: number`, `onValueChange: (value: number) => void`, `balance: number`, `most?: number`, `disabled?: boolean`, `sumsLabel?: string`, `afterLabel?: string`, `currency: string`, `locale?: string`; plus the props of `<div>`
  - `most`: The most the card holds. A sum that would go beyond it cannot be chosen.
  - `currency`: A code such as `JPY` or `EUR`.

## Types

- `TransitTrip`: `{ from: string; to?: string }`
- `TransitEntry`: `{ id: string; kind: "ride" | "top-up" | "shop"; from?: string; to?: string; at: number; amount: number }`

## Sample

```tsx
import { TransitCard } from "./transit-card";

<TransitCard balance={18.4} currency="GBP" style={{ width: 340 }} />;
```
