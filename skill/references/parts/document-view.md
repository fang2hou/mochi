# document-view

Highlights regions of a receipt, form, or scan, such as the source of an `agent-field` value. Set `zoom="close"` to pan and zoom to a highlighted region.

Not for: a file viewer for PDFs, or sources of an answer (`citation`).

```sh
npx @fang2hou/mochi@latest add document-view
```

Files: `document-view.tsx`, `document-view.css`. Comes with: `button`, `document-camera`, `icon`, `part`, `scroll-fade`, `together`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `DocumentView`: plus the props of `<figure>`
  - `label: string`: The accessible name identifying the document.
  - `children: ReactNode`: The document pages, with a `DocumentRegion` wrapping each highlightable area.
  - `place?: string`: The ID of the highlighted place. Highlights all matching regions and scrolls them into view.
  - `onPlacePoint?: (place: string | undefined) => void`: Called with the ID of the hovered region, or `undefined` when the pointer leaves.
  - `zoom?: DocumentZoom`: The controlled zoom mode: `whole` shows the full page, and `close` zooms into the highlighted place.
  - `defaultZoom?: DocumentZoom`: The initial zoom mode (`whole` or `close`), when uncontrolled.
  - `onZoomChange?: (zoom: DocumentZoom) => void`: Called when the zoom button toggles between the full-page and zoomed-in views.
  - `magnification?: number`: The scale multiplier applied to the page in the zoomed-in view.
  - `keepsLine?: boolean`: Keeps the text preceding the highlighted region in view. Use it for forms where labels precede values.
  - `hideZoom?: boolean`: Hides the button that toggles between zoom modes.
  - `closeLabel?: string`: Overrides the default label of the zoom-in button.
  - `wholeLabel?: string`: Overrides the default label of the full-page button.
- `DocumentPage`: plus the props of `<div>`
  - `shape?: "sheet" | "slip"`: `sheet` for a standard page of paper, or `slip` for a narrow receipt strip.
- `DocumentRegion`: plus the props of `<span>`
  - `id: string`: The ID matched against the view's `place` prop. Multiple regions can share the same ID.
  - `box?: readonly [ left: number, top: number, width: number, height: number, ]`: The region's left, top, width, and height over an image, as percentages of a `position: relative` container.

## Types

- `DocumentZoom`: `"whole" | "close"`

## Sample

```tsx
import { DocumentView } from "./document-view";

<DocumentView
  label="Invoice"
  place="due"
  defaultZoom="close"
  style={{ width: 420, height: 240 }}
>
  <Invoice />
</DocumentView>;
```
