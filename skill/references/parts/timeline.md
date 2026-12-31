# timeline

Dated entries one after another: a changelog, comments with replies, the history of a record, a support ticket, or an incident. Turn `line` off for a conversation, where each entry stands for itself.

Not for: a chat with an agent (`message`), its steps (`agent-steps`), or a fixed sequence with an end (`step-track`).

```sh
npx @fang2hou/mochi@latest add timeline
```

Files: `timeline.tsx`, `timeline.css`. Comes with: `avatar`, `icon`, `part`, `state-sign`, `time-format`, `time-zone`, `ui-text`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `Timeline`: `line?: boolean`, `timeZone?: string`; plus the props of `<ol>`
  - `line`: Joins the marks: one thing after another, such as releases or the history of a record. Off for a talk, where each entry stands for itself.
  - `timeZone`: Such as "Asia/Tokyo"; without it the zone of the reader holds, which a server does not know.
- `TimelineItem`: `by?: string`, `byId?: string`, `face?: AvatarFace`, `title?: ReactNode`, `at?: ReactNode`, `trailing?: ReactNode`, `tone?: StateTone`, `icon?: LucideIcon`, `leading?: ReactNode`, `actions?: ReactNode`, `replies?: ReactNode`, `repliesLabel?: string`; plus the props of `<li>`
  - `by`: Who said or did it. Their avatar is the mark, unless there is another one.
  - `byId`: What stays the same about them, such as an id, and chooses their drawing; without it `by` does.
  - `face`: One drawing by its name instead.
  - `title`: What happened: a sentence that goes on after `by`, or alone the title of the text below it.
  - `at`: When. A number is written as day and time; anything else, such as a `DateLabel`, stands there as it is.
  - `trailing`: At the end of the line of the title, such as a badge.
  - `tone`: The filled sign of a state, such as `success` for what is solved.
  - `leading`: Instead of a sign or an icon, such as an `Avatar` with a picture.
  - `actions`: Compact buttons below the text.
  - `replies`: Further entries that answer this one.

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
