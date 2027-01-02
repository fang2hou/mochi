# attendee-list

Lists meeting invitees with their availability, local time, and replies when available.

Not for: picking people (`combobox`), or a general list of records (`list`).

```sh
npx @fang2hou/mochi@latest add attendee-list
```

Files: `attendee-list.tsx`, `attendee-list.css`. Comes with: `avatar`, `badge`, `feedback`, `icon`, `part`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `AttendeeList`: plus the props of `<ul>`
  - `people: readonly Attendee[]`: Invited attendees, each with a name and optional location, local time, and RSVP status.
  - `freeText?: string`: Overrides the default text for an available attendee.
  - `busyText?: string`: Overrides the default text for an attendee with a scheduling conflict.
  - `offText?: string`: Overrides the default text for times outside working hours.
  - `nightText?: string`: Overrides the default text for nighttime hours in the attendee's time zone.
  - `waitingText?: string`: Overrides the default text for an attendee who has not responded.
  - `acceptedText?: string`: Overrides the default text for an attendee who accepted.
  - `declinedText?: string`: Overrides the default text for an attendee who declined.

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
