# document-view

Highlights regions of a receipt, form, or scan, such as the source of an `agent-field` value. Set `zoom="close"` to pan and zoom to a highlighted region.

Not for: a file viewer for PDFs, or sources of an answer (`citation`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz document-view
```

Files: `document-view.tsx`, `document-view.css`. Comes with: `button`, `document-camera`, `icon`, `part`, `scroll-fade`, `together`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `DocumentView`: `label: string`, `children: ReactNode`, `place?: string`, `onPlacePoint?: (place: string | undefined) => void`, `zoom?: DocumentZoom`, `defaultZoom?: DocumentZoom`, `onZoomChange?: (zoom: DocumentZoom) => void`, `magnification?: number`, `keepsLine?: boolean`, `hideZoom?: boolean`, `closeLabel?: string`, `wholeLabel?: string`; plus the props of `<figure>`
  - `label`: Which document it is, for a screen reader.
  - `children`: Document content, with a `DocumentRegion` for each region that can be highlighted.
  - `place`: The id of the place that is lit. Where one value stands twice on the page, both are lit and both stay in view.
  - `onPlacePoint`: The pointer rests on a place, or has left it.
  - `zoom`: Up close it goes to the lit place; without one the page is whole.
  - `magnification`: How many times its size the page has up close.
  - `keepsLine`: Up close the words before the place stay in view with it, and the page comes only as close as they allow: for a form, where the name of a value stands before it.
  - `hideZoom`: Leaves out the button that changes between the two.
- `DocumentPage`: `shape?: "sheet" | "slip"`; plus the props of `<div>`
  - `shape`: A sheet, or the narrow strip that comes out of a till.
- `DocumentRegion`: `id: string`, `box?: readonly [ left: number, top: number, width: number, height: number, ]`; plus the props of `<span>`
  - `id`: What `place` of the view calls it. One value can have several places.
  - `box`: On a picture: left, top, width and height in percent of it. The element that holds both is `position: relative`.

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
