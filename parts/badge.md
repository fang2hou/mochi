# badge

Status in a word or two, with a point in the color of its tone; `leading={null}` leaves it out for a number.

Not for: attributes, tags, or people (`chip`), or actions (`button`).

```sh
npx @fang2hou/mochi@latest add badge
```

Files: `badge.tsx`, `badge.css`. Comes with: `part`, `state-sign`.

## Components

- `Badge`: plus the props of `<span>` and `render`
  - `tone?: BadgeTone`: The semantic color: `success`, `warning`, `danger`, or `info` for statuses, `ai` for agents, and `neutral` otherwise.
  - `size?: "regular" | "row"`: Sets the height: `row` matches inline text line-height, while `regular` stands alone. Use `row` beside text.
  - `leading?: ReactNode`: Replaces the status dot with custom content such as an icon colored by the tone, or `null` to omit it for numeric badges.

## Types

- `BadgeTone`: `StateTone`
- `StateTone`: `"neutral" | "info" | "success" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Badge } from "./badge";

<Badge tone="success">Done</Badge>;
```
