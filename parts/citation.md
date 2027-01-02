# citation

Source attribution: numbered inline badge with hover card (`InlineCitation`) and a source list below the reply (`SourceList`). `ProseCitations` from `prose` puts the badges into streamed text.

Not for: a regular link preview (`preview-card`).

```sh
npx @fang2hou/mochi@latest add citation
```

Files: `citation.tsx`, `citation.css`. Comes with: `part`, `press`, `preview-card`, `ui-text`.

## Components

- `InlineCitation`
  - `source: Source`: Citation metadata including title, section location, excerpt, and URL.
  - `number: number`: One-based citation index matching the reference list below the response.
  - `side?: "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start"`: Preferred side of the trigger where the source preview popup opens.
  - `label?: string`: Overrides the default accessible text for a citation. Read by screen readers.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
- `SourceList`: plus the props of `<section>`
  - `sources: readonly Source[]`: Cited sources ordered by their reference number.
  - `label?: string`: Heading text above the source list, replacing the built-in heading.

## Types

- `Source`: `{ title: string; place: string; excerpt?: string; href?: string }`
- `PreviewCardContentProps`: `Readonly< Omit<ComponentProps<typeof BasePreviewCard.Popup>, "className"> > & { readonly className?: string; readonly side?: PositionerProps["side"]; readonly align?: PositionerProps["align"]; readonly sideOffset?: PositionerProps["sideOffset"]; readonly alignOffset?: PositionerProps["alignOffset"]; readonly anchor?: PositionerProps["anchor"]; readonly container?: PortalContainer | null; }`

## Sample

```tsx
import { InlineCitation } from "./citation";

<InlineCitation number={1} source={policy} />;
```
