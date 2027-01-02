# trip-timeline

A trip of one or a few days as one strand, true to time, with the spare minutes between stops. Pinched where time is short; a stop opens to be changed in place and moves when its time changes.

Not for: steps of an agent (`agent-steps`), or a calendar (`calendar`).

```sh
npx @fang2hou/mochi@latest add trip-timeline
```

Files: `trip-timeline.tsx`, `trip-timeline.css`. Comes with: `collapsible`, `icon`, `locale`, `part`, `presence`, `press`, `text-morph`, `time-format`, `trip-gaps`, `ui-text`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `TripTimeline`: plus the props of `<div>`
  - `days: readonly TripDay[]`: Itinerary days, each containing its scheduled stops and times.
  - `open?: string | null`: The ID of the expanded stop, or `null` for none. Defaults to managing its open state internally.
  - `onOpenChange?: (stop: string | null) => void`: Called with the ID of the newly expanded stop, or `null` when collapsed.
  - `tightMinutes?: number`: Threshold in minutes below which a transfer between two stops is flagged as tight.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering.

## Types

- `TripDay`: `{ id: string; label: string; start: number; stops: readonly TripStop[] }`
- `TripStop`: `{ id: string; icon: LucideIcon; start: number; end: number; title: string; note?: ReactNode; price?: string; main?: boolean; opens?: "start" | "end"; warning?: ReactNode; children?: ReactNode }`
