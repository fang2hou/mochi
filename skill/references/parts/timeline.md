# timeline

Dated entries one after another: a changelog, comments with replies, the history of a record, a support ticket, or an incident. Turn `line` off for a conversation, where each entry stands for itself.

Not for: a chat with an agent (`message`), its steps (`agent-steps`), or a fixed sequence with an end (`step-track`).

```sh
npx @fang2hou/mochi@latest add timeline
```

Files: `timeline.tsx`, `timeline.css`. Comes with: `avatar`, `icon`, `part`, `state-sign`, `time-format`, `time-zone`, `ui-text`, `use-time-zone`. npm: `lucide-react@^1.91.0`.

## Components

- `Timeline`: plus the props of `<ol>`
  - `line?: boolean`: Joins the marks by a line, for what follows one another, such as releases. Without it each entry stands for itself, as in a talk.
  - `timeZone?: string`: The time zone, such as `Asia/Tokyo`. Without it that of the reader holds, which a server does not know.
- `TimelineItem`: plus the props of `<li>`
  - `by?: string`: Who said or did it. Their avatar is the mark, unless there is another one.
  - `byId?: string`: What stays the same about them, such as an id. It chooses their drawing; without it `by` does.
  - `face?: AvatarFace`: The name of one drawing for them, instead of the one chosen by `byId`.
  - `title?: ReactNode`: What happened: a sentence that goes on after `by`, or the title of the text below it.
  - `at?: ReactNode`: When it was. A number is written as day and time; anything else stands there as it is.
  - `trailing?: ReactNode`: At the end of the line of the title, such as a badge.
  - `tone?: StateTone`: The filled sign of a state as the mark, such as `success` for what is solved.
  - `icon?: LucideIcon`: An icon as the mark, for what is no state.
  - `leading?: ReactNode`: In place of a sign or an icon, such as an `Avatar` with a picture.
  - `actions?: ReactNode`: Small buttons below the text.
  - `replies?: ReactNode`: Further entries that answer this one.
  - `repliesLabel?: string`: Your own words for the line over the replies.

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
