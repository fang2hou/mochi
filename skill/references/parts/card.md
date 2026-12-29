# card

A page section with a title, content, and actions. `CardMedia` is a picture from edge to edge, and `CardLink` in the title makes the whole card one link while its buttons still work: products, articles, events.

Not for: nested cards (use `surface` or spacing), or list rows (`list`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz card
```

Files: `card.tsx`, `card.css`. Comes with: `part`, `press`, `surface`.

## Components

- `Card`: `size?: "regular" | "large" | "small"`, `tone?: SurfaceTone`, `outlined?: boolean`; plus the props of `<div>` and `render`
  - `size`: `small` for many of them beside each other; its title may take two lines.
- `CardHeader`: plus the props of `<div>` and `render`
- `CardTitle`: `trailing?: ReactNode`; plus the props of `<div>` and `render`
  - `trailing`: Beside the title, such as a badge or a count; it stays whole while the title truncates.
- `CardDescription`: plus the props of `<div>` and `render`
- `CardActions`: plus the props of `<div>` and `render`
- `CardFooter`: plus the props of `<footer>`
- `CardLink`: plus the props of `<a>` and `render`
- `CardMedia`: `ratio?: number`; plus the props of `<div>`
  - `ratio`: Width to height. The room is there before the picture is.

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
