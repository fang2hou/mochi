# card

A page section with a title, content, and actions. `CardMedia` is a picture from edge to edge, and `CardLink` in the title makes the whole card one link while its buttons still work: products, articles, events. `lines` on `CardTitle`, `CardDescription` and `CardText` limits the text to one line or several, with a tooltip for what is cut; `free` lifts the two lines of a small card.

Not for: nested cards (use `surface` or spacing), or list rows (`list`).

```sh
npx @fang2hou/mochi@latest add card
```

Files: `card.tsx`, `card.css`. Comes with: `card-actions`, `part`, `press`, `surface`, `text-lines`.

## Components

- `Card`: `size?: "regular" | "large" | "small"`, `tone?: SurfaceTone`, `outlined?: boolean`; plus the props of `<div>` and `render`
  - `size`: `small` for many of them beside each other; its title takes two lines unless it says otherwise by `lines`.
- `CardHeader`: plus the props of `<div>` and `render`
- `CardTitle`: `trailing?: ReactNode`, `lines?: TextLines`; plus the props of `<div>` and `render`
  - `trailing`: Beside the title, such as a badge or a count; it stays whole while the title truncates.
  - `lines`: One line or several, which end in an ellipsis, or `free`. A tooltip shows all of a text that is cut.
- `CardDescription`: `lines?: TextLines`; plus the props of `<div>` and `render`
  - `lines`: One line or several, which end in an ellipsis, or `free`. A tooltip shows all of a text that is cut.
- `CardText`: `lines?: TextLines`; plus the props of `<div>` and `render`
  - `lines`: One line or several, which end in an ellipsis, or `free`. A tooltip shows all of a text that is cut.
- `CardFooter`: plus the props of `<footer>`
- `CardLink`: plus the props of `<a>` and `render`
- `CardMedia`: `ratio?: number`; plus the props of `<div>`
  - `ratio`: Width to height. The room is there before the picture is.
- `CardActions`: plus the props of `<div>` and `render`

## Types

- `TextLines`: `number | "free"`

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
