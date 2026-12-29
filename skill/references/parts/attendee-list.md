# attendee-list

People asked to a meeting: whether each can, the local time there, and later the answers.

Not for: picking people (`combobox`), or a general list of records (`list`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz attendee-list
```

Files: `attendee-list.tsx`, `attendee-list.css`. Comes with: `avatar`, `badge`, `feedback`, `icon`, `part`, `text-morph`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `AttendeeList`: `people: readonly Attendee[]`, `freeText?: string`, `busyText?: string`, `offText?: string`, `nightText?: string`, `waitingText?: string`, `acceptedText?: string`, `declinedText?: string`; plus the props of `<ul>`
  - `offText`: Awake, but outside the working hours.

## Types

- `Attendee`: `{ id: string; name: string; src?: string; place?: string; time?: string; state?: AttendeeState; note?: ReactNode }`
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
      state: count > 2 ? "accepted" : "waiting",
    },
  ]}
/>;
```
