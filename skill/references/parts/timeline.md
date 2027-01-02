# timeline

Dated entries one after another: a changelog, comments with replies, the history of a record, a support ticket, or an incident. Turn `line` off for a conversation, where each entry stands for itself.

Not for: a chat with an agent (`message`), its steps (`agent-steps`), or a fixed sequence with an end (`step-track`).

```sh
npx @fang2hou/mochi@latest add timeline
```

Files: `timeline.tsx`, `timeline.css`. Comes with: `avatar`, `icon`, `part`, `state-sign`, `time-format`, `time-zone`, `ui-text`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `Timeline`: plus the props of `<ol>`
  - `line?: boolean`: Connects timeline markers with a vertical line for sequential events like releases. By default, entries appear standalone, as in a discussion.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Defaults to the reader's own, which is unknown during server rendering.
- `TimelineItem`: plus the props of `<li>`
  - `by?: string`: The actor's name, whose generated avatar serves as the marker unless overridden.
  - `byId?: string`: A stable identifier used to pick a consistent avatar illustration; defaults to `by`.
  - `face?: AvatarFace`: A specific avatar illustration name, overriding the one derived from `byId`.
  - `title?: ReactNode`: The event summary: either a phrase continuing after `by`, or a heading above the body content.
  - `at?: ReactNode`: The event timestamp; numeric values format as date and time, while other nodes render as provided.
  - `trailing?: ReactNode`: Content at the end of the title row, such as a badge.
  - `tone?: StateTone`: Renders a filled status icon as the marker, such as `success` for a resolved item.
  - `icon?: LucideIcon`: An icon used as the marker for non-status events.
  - `leading?: ReactNode`: Custom leading marker replacing the status sign or icon, such as an image `Avatar`.
  - `actions?: ReactNode`: Compact action buttons rendered below the body.
  - `replies?: ReactNode`: Nested timeline entries replying to this item.
  - `repliesLabel?: string`: Overrides the default text for the replies heading.

## Types

- `AvatarFace`: `MochiFace | (string & {})`
- `StateTone`: `"neutral" | "info" | "success" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { FilePlus2, Gauge, UserRoundCheck, UserRoundPlus } from "lucide-react";
import { Timeline, TimelineItem } from "./timeline";

<Timeline style={{ width: 520 }}>
  <TimelineItem
    icon={FilePlus2}
    by="Maya Reed"
    title="attached the signed contract"
    at={new Date(2026, 11, 16, 16, 12).getTime()}
  />
  <TimelineItem
    icon={Gauge}
    by="Claire Brooks"
    title="raised the credit limit to $25,000"
    at={new Date(2026, 11, 9, 9, 30).getTime()}
  />
  <TimelineItem
    icon={UserRoundCheck}
    by="Claire Brooks"
    title="changed the account owner to Sam Patel"
    at={new Date(2026, 10, 27, 13, 8).getTime()}
  />
  <TimelineItem
    icon={UserRoundPlus}
    by="Maya Reed"
    title="created this customer"
    at={new Date(2026, 10, 24, 10, 45).getTime()}
  />
</Timeline>;
```
