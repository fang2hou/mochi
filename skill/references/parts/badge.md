# badge

Status in a word or two, with a point in the color of its tone; `leading={null}` leaves it out for a number.

Not for: attributes, tags, or people (`chip`), or actions (`button`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz badge
```

Files: `badge.tsx`, `badge.css`. Comes with: `part`, `state-sign`.

## Components

- `Badge`: `tone?: BadgeTone`, `size?: "regular" | "row"`, `leading?: ReactNode`; plus the props of `<span>` and `render`
  - `leading`: In place of the point in the color of the tone, which an icon takes on. `null` draws none, for a number.

## Types

- `BadgeTone`: `StateTone`
- `StateTone`: `"neutral" | "info" | "success" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Badge } from "./badge";

<Badge tone="success">Done</Badge>;
```
