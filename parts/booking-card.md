# booking-card

A booked ticket or room with its way, number, and price; also held or cancelled.

Not for: asking for permission to book (`approval`), or a preview on hover (`preview-card`).

```sh
npx @fang2hou/mochi@latest add booking-card
```

Files: `booking-card.tsx`, `booking-card.css`. Comes with: `badge`, `copy-button`, `feedback`, `icon`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `BookingCard`: plus the props of `<article>`
  - `icon: LucideIcon`: An icon representing the booking type, such as lodging or rail.
  - `title: string`: The primary booking subject, such as the hotel or train name.
  - `note?: ReactNode`: Secondary details below the title, such as room type or seat assignment.
  - `price?: string`: The pre-formatted price string.
  - `from?: BookingPlace`: Origin or check-in details including time and location; pair with `to`.
  - `to?: BookingPlace`: Destination or check-out details including time and location; pair with `from`.
  - `number?: string`: The confirmation number displayed below the divider with a copy button.
  - `facts?: readonly (readonly [name: string, value: string])[]`: Key-value details needed at check-in or boarding, shown below the divider.
  - `state?: "booked" | "held" | "cancelled"`: The reservation status: `booked`, `cancelled`, or `held` for a temporary unconfirmed hold.
  - `numberLabel?: string`: Overrides the default text for the confirmation number label.
  - `bookedText?: string`: Overrides the default text for the `booked` status.
  - `heldText?: string`: Overrides the default text for the `held` status.
  - `cancelledText?: string`: Overrides the default text for the `cancelled` status.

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
