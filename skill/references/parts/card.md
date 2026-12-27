# card

A page section with a title, content, and actions.

Not for: nested cards (use `surface` or spacing), or list rows (`list`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/card
```

Files: `card.tsx`, `card.css`. Comes with: `part`, `surface`.

## Components

- `Card`: `size?: "regular" | "large"`, `tone?: SurfaceTone`, `outlined?: boolean`; plus the props of `<div>` and `render`
- `CardHeader`: plus the props of `<div>` and `render`
- `CardTitle`: `trailing?: ReactNode`; plus the props of `<div>` and `render`
  - `trailing`: Beside the title, such as a badge or a count; it stays whole while the title truncates.
- `CardDescription`: plus the props of `<div>` and `render`
- `CardActions`: plus the props of `<div>` and `render`
- `CardFooter`: plus the props of `<footer>`

## Sample

```tsx
import { Card, CardDescription, CardHeader, CardTitle } from "./card";

<Card style={{ width: 360 }}>
  <CardHeader>
    <CardTitle>Meeting notes</CardTitle>
    <CardDescription>Updated Dec 17</CardDescription>
  </CardHeader>
  Three decisions and five follow-ups. Everyone who attended can edit.
</Card>;
```
