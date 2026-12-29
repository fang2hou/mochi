# trip-timeline

A trip of one or a few days as one strand, true to time, with the spare minutes between stops. Pinched where time is short; a stop opens to be changed in place and moves when its time changes.

Not for: steps of an agent (`agent-steps`), or a calendar (`calendar`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz trip-timeline
```

Files: `trip-timeline.tsx`, `trip-timeline.css`. Comes with: `collapsible`, `icon`, `locale`, `part`, `presence`, `press`, `text-morph`, `time-format`, `trip-gaps`, `ui-text`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `TripTimeline`: `days: readonly TripDay[]`, `open?: string | null`, `onOpenChange?: (stop: string | null) => void`, `tightMinutes?: number`, `timeZone?: string`; plus the props of `<div>`
  - `open`: The stop whose content is open. Without it the part remembers it itself.
  - `tightMinutes`: With less than this between two stops the gap is marked as tight.
  - `timeZone`: Such as "Asia/Tokyo"; without it the zone of the reader holds, which a server does not know.

## Types

- `TripDay`: `{ id: string; label: string; start: number; stops: readonly TripStop[] }`
- `TripStop`: `{ id: string; icon: LucideIcon; start: number; end: number; title: string; note?: ReactNode; price?: string; main?: boolean; opens?: "start" | "end"; warning?: ReactNode; children?: ReactNode }`
