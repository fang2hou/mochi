# trip-timeline

A trip of one or a few days as one strand, true to time, with the spare minutes between stops. Pinched where time is short; a stop opens to be changed in place and moves when its time changes.

Not for: steps of an agent (`agent-steps`), or a calendar (`calendar`).

```sh
npx @fang2hou/mochi@latest add trip-timeline
```

Files: `trip-timeline.tsx`, `trip-timeline.css`. Comes with: `collapsible`, `icon`, `locale`, `part`, `presence`, `press`, `text-morph`, `time-format`, `trip-gaps`, `ui-text`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `TripTimeline`: plus the props of `<div>`
  - `days: readonly TripDay[]`: The days of the trip, each with its stops and their times.
  - `open?: string | null`: The stop whose content is open, or `null` for none. Without it the part remembers it itself.
  - `onOpenChange?: (stop: string | null) => void`: Called with the stop that opens, or with `null` when it closes.
  - `tightMinutes?: number`: With fewer minutes than this between two stops the gap is marked as tight.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Without it that of the reader holds, which a server does not know.

## Types

- `TripDay`: `{ id: string; label: string; start: number; stops: readonly TripStop[] }`
- `TripStop`: `{ id: string; icon: LucideIcon; start: number; end: number; title: string; note?: ReactNode; price?: string; main?: boolean; opens?: "start" | "end"; warning?: ReactNode; children?: ReactNode }`
