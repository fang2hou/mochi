# attendee-list

Lists meeting invitees with their availability, local time, and replies when available.

Not for: picking people (`combobox`), or a general list of records (`list`).

```sh
npx @fang2hou/mochi@latest add attendee-list
```

Files: `attendee-list.tsx`, `attendee-list.css`. Comes with: `avatar`, `badge`, `feedback`, `icon`, `part`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `AttendeeList`: plus the props of `<ul>`
  - `people: readonly Attendee[]`: Everybody who is asked, each with a name and, where known, their place, their time and their answer.
  - `freeText?: string`: Your own words for somebody who has time.
  - `busyText?: string`: Your own words for somebody who has something else then.
  - `offText?: string`: Your own words for a time outside the working hours.
  - `nightText?: string`: Your own words for a time at which it is night there.
  - `waitingText?: string`: Your own words for somebody who has not answered.
  - `acceptedText?: string`: Your own words for somebody who has accepted.
  - `declinedText?: string`: Your own words for somebody who has declined.

## Types

- `Attendee`: `{ id: string; name: string; src?: string; face?: AvatarFace; place?: string; time?: string; state?: AttendeeState; note?: ReactNode }`
- `AvatarFace`: `MochiFace | (string & {})`
- `AttendeeState`: `"free" | "busy" | "off" | "night" | "waiting" | "accepted" | "declined"`

## Sample

```tsx
import { AttendeeList } from "./attendee-list";

<AttendeeList
  people={[
    {
      id: "priya",
      name: "Priya Shah",
      state: count > 0 ? "accepted" : "waiting",
    },
    {
      id: "grace",
      name: "Grace Miller",
      state: count > 1 ? "accepted" : "waiting",
    },
    {
      id: "mateo",
      name: "Mateo Reyes",
      face: "yuzu",
      state: count > 2 ? "accepted" : "waiting",
    },
  ]}
/>;
```
