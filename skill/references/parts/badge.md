# badge

Status in a word or two, with a point in the color of its tone; `leading={null}` leaves it out for a number.

Not for: attributes, tags, or people (`chip`), or actions (`button`).

```sh
npx @fang2hou/mochi@latest add badge
```

Files: `badge.tsx`, `badge.css`. Comes with: `part`, `state-sign`.

## Components

- `Badge`: plus the props of `<span>` and `render`
  - `tone?: BadgeTone`: What it says: `success`, `warning`, `danger` and `info` for states, `ai` for an agent, `neutral` for the rest.
  - `size?: "regular" | "row"`: `row` is as high as a line of text, for a badge beside words; `regular` stands by itself.
  - `leading?: ReactNode`: In place of the point in the colour of the tone, such as an icon, which takes the colour on. `null` draws none, for a number.

## Types

- `BadgeTone`: `StateTone`
- `StateTone`: `"neutral" | "info" | "success" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Badge } from "./badge";

<Badge tone="success">Done</Badge>;
```
