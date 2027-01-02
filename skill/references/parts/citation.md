# citation

Source attribution: numbered inline badge with hover card (`InlineCitation`) and a source list below the reply (`SourceList`).

Not for: a regular link preview (`preview-card`).

```sh
npx @fang2hou/mochi@latest add citation
```

Files: `citation.tsx`, `citation.css`. Comes with: `part`, `press`, `preview-card`, `ui-text`.

## Components

- `InlineCitation`
  - `source: Source`: The source with its title, its place in it, an excerpt and its address.
  - `number: number`: Its place in the list under the answer, counted from 1.
  - `side?: "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start"`: The side the card with the source opens on.
  - `label?: string`: Your own words for a source, for a screen reader.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
- `SourceList`: plus the props of `<section>`
  - `sources: readonly Source[]`: The sources in the order of their numbers.
  - `label?: string`: The heading over the sources, in place of the built-in one.

## Types

- `Source`: `{ title: string; place: string; excerpt?: string; href?: string }`
- `PreviewCardContentProps`: `Readonly< Omit<ComponentProps<typeof BasePreviewCard.Popup>, "className"> > & { readonly className?: string; readonly side?: PositionerProps["side"]; readonly align?: PositionerProps["align"]; readonly sideOffset?: PositionerProps["sideOffset"]; readonly alignOffset?: PositionerProps["alignOffset"]; readonly anchor?: PositionerProps["anchor"]; readonly container?: PortalContainer | null; }`

## Sample

```tsx
import { InlineCitation } from "./citation";

<InlineCitation number={1} source={policy} />;
```
