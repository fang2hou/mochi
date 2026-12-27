# parcel-track

Where a parcel is, as four or five steps on a quiet line; also cancelled.

Not for: the steps of an agent (`agent-steps`), or a share of work done (`progress`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/parcel-track
```

Files: `parcel-track.tsx`, `parcel-track.css`. Comes with: `badge`, `part`, `ui-text`.

## Components

- `ParcelTrack`: `label: string`, `steps: readonly ParcelStep[]`, `current: string`, `cancelled?: boolean`, `doneText?: string`, `cancelledText?: string`; plus the props of `<ol>`
  - `steps`: Four or five, the last of them the delivery.
  - `current`: The step it is at.

## Types

- `ParcelStep`: `{ id: string; label: string; note?: ReactNode }`

## Sample

```tsx
import { ParcelTrack } from "./parcel-track";

<ParcelTrack
  style={{ width: 460 }}
  label="Package status"
  current="shipped"
  steps={[
    { id: "ordered", label: "Ordered", note: "Jan 19" },
    { id: "packed", label: "Packed", note: "Jan 20" },
    { id: "shipped", label: "In transit", note: "Jan 20" },
    { id: "delivered", label: "Delivered", note: "Jan 21" },
  ]}
/>;
```
