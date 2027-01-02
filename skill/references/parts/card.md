# card

A page section with a title, content, and actions. `CardMedia` is a picture from edge to edge, and `CardLink` in the title makes the whole card one link while its buttons still work: products, articles, events. `lines` on `CardTitle`, `CardDescription` and `CardText` limits the text to one line or several, with a tooltip for what is cut; `free` lifts the two lines of a small card. `sticky` on `CardFooter` keeps the main action of a long card in view; a `Separator` above it is the line at its end.

Not for: nested cards (use `surface` or spacing), or list rows (`list`).

```sh
npx @fang2hou/mochi@latest add card
```

Files: `card.tsx`, `card.css`. Comes with: `card-actions`, `card-footer`, `part`, `press`, `surface`, `text-lines`.

## Components

- `Card`: plus the props of `<div>` and `render`
  - `size?: "regular" | "large" | "small"`: Padding and typography scale: `small` for dense card grids, or `large` for a hero card.
  - `tone?: SurfaceTone`: The background color: `surface` for standard cards, `subtle` or `sunken` for recessed areas, `ai` for agent content, and status tones for alerts.
  - `outlined?: boolean`: Draws a border around the container. Use it when matching the surrounding background color.
- `CardHeader`: plus the props of `<div>` and `render`
  - `align?: "start" | "center"`: Aligns the title and description. Use `center` above centered content, without `CardActions`.
- `CardTitle`: plus the props of `<div>` and `render`
  - `trailing?: ReactNode`: Content placed beside the title, such as a badge or count, remaining untruncated when the title clips.
  - `lines?: TextLines`: Maximum visible lines before truncating with an ellipsis (showing full text in a tooltip), or `free` for no limit.
- `CardDescription`: plus the props of `<div>` and `render`
  - `lines?: TextLines`: Maximum visible lines before truncating with an ellipsis (showing full text in a tooltip), or `free` for no limit.
- `CardText`: plus the props of `<div>` and `render`
  - `lines?: TextLines`: Maximum visible lines before truncating with an ellipsis (showing full text in a tooltip), or `free` for no limit.
- `CardLink`: plus the props of `<a>` and `render`
- `CardMedia`: plus the props of `<div>`
  - `ratio?: number`: Aspect ratio as width divided by height, reserving layout space before the image loads.
- `CardActions`: plus the props of `<div>` and `render`
- `CardFooter`: plus the props of `<footer>`
  - `sticky?: boolean`: Keeps the footer in view at the lower edge while a long card scrolls behind it. At the end of the card it rests in its ordinary place.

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
