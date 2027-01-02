# availability

Free and busy times of several people across a week, with what is open to everyone standing out. Press, draw, or drag a time in steps of 15 minutes; optional second time zone.

Not for: a single date (`calendar`), or a start and end time for one person (`time-picker`).

```sh
npx @fang2hou/mochi@latest add availability
```

Files: `availability.tsx`, `availability.css`. Comes with: `availability-times`, `glide`, `icon`, `locale`, `part`, `pointer-drag`, `scroll-area`, `time-format`, `time-slots`, `time-zone`, `tooltip`, `ui-text`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `Availability`: `days: readonly number[]`, `from?: number`, `to?: number`, `people: readonly AvailabilityPerson[]`, `minutes?: number`, `value?: TimeRange | undefined`, `onValueChange?: (range: TimeRange) => void`, `proposals?: readonly TimeRange[]`, `zone?: AvailabilityZone`, `timeZone?: string`, `wheelSideways?: boolean`, `label?: string`, `freeText?: string`, `oneText?: string`, `severalText?: string`; plus the props of `<div>`
  - `days`: Midnight of each day shown. Where there is no room for all of them they scroll sideways.
  - `minutes`: How long the meeting is. A press takes a time of this length.
  - `proposals`: Shine out of the times that are free for everybody.
  - `zone`: The clock of somebody elsewhere, at the other side of the days.
  - `timeZone`: Such as "Asia/Tokyo"; without it the zone of the reader holds, which a server does not know.
  - `wheelSideways`: An ordinary wheel, which only goes up and down, moves the days sideways. Off, for one reads past a calendar.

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
