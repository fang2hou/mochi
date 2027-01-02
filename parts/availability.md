# availability

Free and busy times of several people across a week, with what is open to everyone standing out. Press, draw, or drag a time in steps of 15 minutes; optional second time zone.

Not for: a single date (`calendar`), or a start and end time for one person (`time-picker`).

```sh
npx @fang2hou/mochi@latest add availability
```

Files: `availability.tsx`, `availability.css`. Comes with: `availability-times`, `glide`, `icon`, `locale`, `part`, `pointer-drag`, `scroll-area`, `time-format`, `time-slots`, `time-zone`, `tooltip`, `ui-text`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `Availability`: plus the props of `<div>`
  - `days: readonly number[]`: Start-of-day timestamps in Unix milliseconds for each displayed column, scrolling horizontally on overflow.
  - `from?: number`: The first visible hour of the grid, from 0 to 24.
  - `to?: number`: The last visible hour of the grid, from 0 to 24.
  - `people: readonly AvailabilityPerson[]`: Participants overlaid on the grid, each with their busy time intervals.
  - `minutes?: number`: The meeting duration in minutes selected when pressing a time slot.
  - `value?: TimeRange | undefined`: The selected time slot, containing `start` and `end`.
  - `onValueChange?: (range: TimeRange) => void`: Called with the next value whenever the selection changes.
  - `proposals?: readonly TimeRange[]`: Suggested time ranges highlighted among the mutually available slots.
  - `zone?: AvailabilityZone`: A secondary time zone axis displayed along the opposite edge of the grid.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering.
  - `wheelSideways?: boolean`: Maps vertical mouse wheel scrolling to horizontal movement. Defaults to `false` so vertical page scrolling passes smoothly over it.
  - `label?: string`: Overrides the default accessible name.
  - `freeText?: string`: Overrides the default text for slots where everyone is available.
  - `oneText?: string`: Overrides the default text for slots where one person is busy, including their name.
  - `severalText?: string`: Overrides the default text for slots where multiple people are busy, including the count.

## Types

- `AvailabilityPerson`: `{ id: string; name: string; busy: readonly BusyTime[]; loading?: boolean }`
- `TimeRange`: `{ start: number; end: number }`
- `AvailabilityZone`: `{ label: string; offset: number }`

## Sample

```tsx
import { Availability } from "./availability";

<Availability
  style={{ width: 520 }}
  days={days}
  to={17}
  people={[
    { id: "grace", name: "Grace", busy: grace },
    { id: "daniel", name: "Daniel", busy: daniel },
  ]}
  value={range}
  onValueChange={setRange}
/>;
```
