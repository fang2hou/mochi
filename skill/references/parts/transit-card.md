# transit-card

Rechargeable travel card with a balance that counts and the current trip as a line on the card; `TransitTrips` lists recent trips and `TransitTopUp` offers amounts. Neutral by default; name, color, and mark are props. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

Not for: a bank card (`payment-card`), or a copy of a real transit card, whose design is protected.

```sh
npx @fang2hou/mochi@latest add transit-card
```

Files: `transit-card.tsx`, `transit-card.css`. Comes with: `card-face`, `counted-amount`, `icon`, `list`, `money-format`, `part`, `radio-group`, `small-mochi`, `text-morph`, `time-format`, `ui-text`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `TransitCard`: plus the props of `<div>`
  - `balance: number`: The current stored-value balance on the card.
  - `trip?: TransitTrip`: An active or recent ride on the card's line, from boarding station to exit station.
  - `name?: string`: The display name of the transit card.
  - `mark?: ReactNode`: The logo or emblem of the card issuer.
  - `balanceLabel?: string`: Overrides the default text for the balance label.
  - `ridingLabel?: string`: Overrides the default text for the in-transit status.
  - `color?: string`: The issuer brand color, automatically adjusted to preserve text contrast on the card.
  - `selected?: boolean`: Draws a selection border around the card.
  - `tilt?: boolean`: Tilts the card subtly toward the pointer on hover. Set to `false` inside lists.
  - `color?: string`: The issuer brand color, automatically adjusted to preserve text contrast on the card.
  - `selected?: boolean`: Draws a selection border around the card.
  - `tilt?: boolean`: Tilts the card subtly toward the pointer on hover. Set to `false` inside lists.
  - `currency: string`: The ISO currency code, such as `JPY` or `EUR`.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
- `TransitTrips`
  - `entries: readonly TransitEntry[]`: Rides and top-ups ordered newest first, each with its timestamp and amount.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering.
  - `label?: string`: Overrides the default heading above the trip history.
  - `topUpLabel?: string`: Overrides the default text for a top-up entry.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
  - `currency: string`: The ISO currency code, such as `JPY` or `EUR`.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.
- `TransitTopUp`: plus the props of `<div>`
  - `sums: readonly number[]`: Preset top-up amounts to choose from.
  - `value: number`: The selected top-up amount.
  - `onValueChange: (value: number) => void`: Called with the newly selected top-up amount.
  - `balance: number`: The card balance prior to topping up.
  - `most?: number`: The maximum allowed balance on the card; amounts exceeding this limit are disabled.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `sumsLabel?: string`: Overrides the default text for the top-up amount options.
  - `afterLabel?: string`: Overrides the default text for the resulting balance after top-up.
  - `currency: string`: The ISO currency code, such as `JPY` or `EUR`.
  - `locale?: string`: The BCP 47 locale tag for formatting, such as `en-GB`. Defaults to the page locale.

## Types

- `TransitTrip`: `{ from: string; to?: string }`
- `TransitEntry`: `{ id: string; kind: "ride" | "top-up" | "shop"; from?: string; to?: string; at: number; amount: number }`

## Sample

```tsx
import { TransitCard } from "./transit-card";

<TransitCard balance={18.4} currency="GBP" style={{ width: 340 }} />;
```
