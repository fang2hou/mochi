# booking-card

A booked ticket or room with its way, number, and price; also held or cancelled.

Not for: asking for permission to book (`approval`), or a preview on hover (`preview-card`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz booking-card
```

Files: `booking-card.tsx`, `booking-card.css`. Comes with: `badge`, `copy-button`, `feedback`, `icon`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `BookingCard`: `icon: LucideIcon`, `title: string`, `note?: ReactNode`, `price?: string`, `from?: BookingPlace`, `to?: BookingPlace`, `number?: string`, `facts?: readonly (readonly [name: string, value: string])[]`, `state?: "booked" | "held" | "cancelled"`, `numberLabel?: string`, `bookedText?: string`, `heldText?: string`, `cancelledText?: string`; plus the props of `<article>`
  - `from`: A leg from one place to another, or the first and the last day.
  - `number`: Under the seam: the number of the booking, which can be copied, and what one shows at the door.
  - `state`: `held` is not booked yet, only set aside.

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
