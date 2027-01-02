# card

A page section with a title, content, and actions. `CardMedia` is a picture from edge to edge, and `CardLink` in the title makes the whole card one link while its buttons still work: products, articles, events. `lines` on `CardTitle`, `CardDescription` and `CardText` limits the text to one line or several, with a tooltip for what is cut; `free` lifts the two lines of a small card.

Not for: nested cards (use `surface` or spacing), or list rows (`list`).

```sh
npx @fang2hou/mochi@latest add card
```

Files: `card.tsx`, `card.css`. Comes with: `card-actions`, `part`, `press`, `surface`, `text-lines`.

## Components

- `Card`: plus the props of `<div>` and `render`
  - `size?: "regular" | "large" | "small"`: `small` for many cards beside each other, `large` for one that leads the page.
  - `tone?: SurfaceTone`: The ground: `surface` for a card, `subtle` and `sunken` for what lies deeper, `ai` for an agent, the others for states.
  - `outlined?: boolean`: Draws a line around it, for a ground like the one it lies on.
- `CardHeader`: plus the props of `<div>` and `render`
  - `align?: "start" | "center"`: Where title and description stand: `center` above something that stands in the middle, without `CardActions`.
- `CardTitle`: plus the props of `<div>` and `render`
  - `trailing?: ReactNode`: Beside the title, such as a badge or a count. It stays whole while the title is cut.
  - `lines?: TextLines`: How many lines the text may take before it ends in an ellipsis, or `free`. A tooltip shows all of a text that is cut.
- `CardDescription`: plus the props of `<div>` and `render`
  - `lines?: TextLines`: How many lines the text may take before it ends in an ellipsis, or `free`. A tooltip shows all of a text that is cut.
- `CardText`: plus the props of `<div>` and `render`
  - `lines?: TextLines`: How many lines the text may take before it ends in an ellipsis, or `free`. A tooltip shows all of a text that is cut.
- `CardFooter`: plus the props of `<footer>`
- `CardLink`: plus the props of `<a>` and `render`
- `CardMedia`: plus the props of `<div>`
  - `ratio?: number`: The width divided by the height. The room is there before the picture is.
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
