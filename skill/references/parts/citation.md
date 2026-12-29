# citation

Source attribution: numbered inline badge with hover card (`InlineCitation`) and a source list below the reply (`SourceList`).

Not for: a regular link preview (`preview-card`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz citation
```

Files: `citation.tsx`, `citation.css`. Comes with: `part`, `press`, `preview-card`, `ui-text`.

## Components

- `InlineCitation`: `source: Source`, `number: number`, `side?: PreviewCardContentProps["side"]`, `label?: string`, `className?: string`, `style?: CSSProperties`
  - `number`: Its place in the list under the answer, from 1.
- `SourceList`: `sources: readonly Source[]`, `label?: string`; plus the props of `<section>`

## Types

- `Source`: `{ title: string; place: string; excerpt?: string; href?: string }`
- `PreviewCardContentProps`: `Readonly< Omit<ComponentProps<typeof BasePreviewCard.Popup>, "className"> > & { readonly className?: string; readonly side?: PositionerProps["side"]; readonly align?: PositionerProps["align"]; readonly sideOffset?: PositionerProps["sideOffset"]; readonly alignOffset?: PositionerProps["alignOffset"]; readonly anchor?: PositionerProps["anchor"]; readonly container?: PortalContainer | null; }`

## Sample

```tsx
import { InlineCitation } from "./citation";

<InlineCitation number={1} source={policy} />;
```
