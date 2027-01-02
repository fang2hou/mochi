# availability

Free and busy times of several people across a week, with what is open to everyone standing out. Press, draw, or drag a time in steps of 15 minutes; optional second time zone.

Not for: a single date (`calendar`), or a start and end time for one person (`time-picker`).

```sh
npx @fang2hou/mochi@latest add availability
```

Files: `availability.tsx`, `availability.css`. Comes with: `availability-times`, `glide`, `icon`, `locale`, `part`, `pointer-drag`, `scroll-area`, `time-format`, `time-slots`, `time-zone`, `tooltip`, `ui-text`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `Availability`: plus the props of `<div>`
  - `days: readonly number[]`: Midnight of each day shown, in milliseconds. Where they have no room they scroll sideways.
  - `from?: number`: The first hour shown, from 0 to 24.
  - `to?: number`: The last hour shown, from 0 to 24.
  - `people: readonly AvailabilityPerson[]`: The people whose calendars lie over the days, each with the times at which they are busy.
  - `minutes?: number`: How long the meeting is, in minutes. A press takes a time of this length.
  - `value?: TimeRange | undefined`: The time that is chosen, with its `start` and `end`.
  - `onValueChange?: (range: TimeRange) => void`: Called with the new value whenever it changes.
  - `proposals?: readonly TimeRange[]`: Times to suggest, which shine out of those that are free for everybody.
  - `zone?: AvailabilityZone`: A second clock for somebody elsewhere, at the other side of the days.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Without it that of the reader holds, which a server does not know.
  - `wheelSideways?: boolean`: Lets an ordinary wheel move it sideways. Off by itself, so that one can scroll past it.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `freeText?: string`: Your own words for a time at which everybody is free.
  - `oneText?: string`: Your own words for a time at which one person is busy, with the name in it.
  - `severalText?: string`: Your own words for a time at which several are busy, with their number in it.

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
