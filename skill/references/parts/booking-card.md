# booking-card

A booked ticket or room with its way, number, and price; also held or cancelled.

Not for: asking for permission to book (`approval`), or a preview on hover (`preview-card`).

```sh
npx @fang2hou/mochi@latest add booking-card
```

Files: `booking-card.tsx`, `booking-card.css`. Comes with: `badge`, `copy-button`, `feedback`, `icon`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `BookingCard`: plus the props of `<article>`
  - `icon: LucideIcon`: The icon for the kind of booking, such as a bed or a train.
  - `title: string`: What is booked, such as the name of the hotel or the train.
  - `note?: ReactNode`: A quiet line below the title, such as the room or the seat.
  - `price?: string`: The price, as a text that is already written.
  - `from?: BookingPlace`: Where a journey begins, or the first day, with its time and place. Give it together with `to`.
  - `to?: BookingPlace`: Where a journey ends, or the last day, with its time and place. Give it together with `from`.
  - `number?: string`: The number of the booking, below the seam, with a button that copies it.
  - `facts?: readonly (readonly [name: string, value: string])[]`: What one shows at the door, below the seam, as pairs of name and value.
  - `state?: "booked" | "held" | "cancelled"`: Whether it is `booked`, `cancelled` or only `held`, which means set aside and not booked yet.
  - `numberLabel?: string`: Your own words for the name of the booking number.
  - `bookedText?: string`: Your own words for the state `booked`.
  - `heldText?: string`: Your own words for the state `held`.
  - `cancelledText?: string`: Your own words for the state `cancelled`.

## Types

- `BookingPlace`: `{ time: string; place: string }`

## Sample

```tsx
import { TrainFront } from "lucide-react";
import { BookingCard } from "./booking-card";

<BookingCard
  style={{ width: 460 }}
  icon={TrainFront}
  title="Train to Baltimore"
  note="Wednesday, January 20"
  from={{ time: "09:33", place: "New York" }}
  to={{ time: "11:59", place: "Baltimore" }}
  number="NL-48C7Q2"
  facts={[
    ["Train", "Northline 122"],
    ["Seat", "Car 4, 12A"],
  ]}
  price="$112"
/>;
```
