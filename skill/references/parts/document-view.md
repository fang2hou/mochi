# document-view

Highlights regions of a receipt, form, or scan, such as the source of an `agent-field` value. Set `zoom="close"` to pan and zoom to a highlighted region.

Not for: a file viewer for PDFs, or sources of an answer (`citation`).

```sh
npx @fang2hou/mochi@latest add document-view
```

Files: `document-view.tsx`, `document-view.css`. Comes with: `button`, `document-camera`, `icon`, `part`, `scroll-fade`, `together`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `DocumentView`: plus the props of `<figure>`
  - `label: string`: Which document it is, for a screen reader.
  - `children: ReactNode`: The pages of the document, with a `DocumentRegion` around each place that can be lit.
  - `place?: string`: The id of the place that is lit. All regions with this id are lit and stay in view.
  - `onPlacePoint?: (place: string | undefined) => void`: Called with the id of the place the pointer rests on, or `undefined` once it has left.
  - `zoom?: DocumentZoom`: `whole` shows the page, `close` goes to the lit place, where the app keeps it.
  - `defaultZoom?: DocumentZoom`: How close it is at the beginning: `whole` or `close`.
  - `onZoomChange?: (zoom: DocumentZoom) => void`: Called when the button changes between the whole page and the close view.
  - `magnification?: number`: How many times its size the page has in the close view.
  - `keepsLine?: boolean`: Keeps the words before the place in view too, for a form in which the name of a value stands before it.
  - `hideZoom?: boolean`: Leaves out the button that changes between the two views.
  - `closeLabel?: string`: Your own words for the button that goes close.
  - `wholeLabel?: string`: Your own words for the button that shows the whole page.
- `DocumentPage`: plus the props of `<div>`
  - `shape?: "sheet" | "slip"`: `sheet` for a page of paper, `slip` for the narrow strip of a till.
- `DocumentRegion`: plus the props of `<span>`
  - `id: string`: The id by which `place` of the view finds it. Several regions may have the same.
  - `box?: readonly [ left: number, top: number, width: number, height: number, ]`: Its left, top, width and height on a picture, in percent. The element that holds both is `position: relative`.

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
