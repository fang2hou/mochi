# selection-indicator

Sliding background for the selected item in a custom control. Place it first in the track. Give items `color: var(--ground-ink, var(--color-text-2))` and a radius, set hover or other text colors via `--track-ink`, set `isolation: isolate` on the track, and style `[data-selected]` bold—the component delays it until the background arrives.

Not for: `tabs` and `segmented-control` (built in).

```sh
npx @fang2hou/mochi@latest add selection-indicator
```

Files: `selection-indicator.tsx`, `selection-indicator.css`. Comes with: `ground-arrival`, `plate-motion`, `press`, `segment-layout`, `segment-movement`, `segment-pointer`, `sliding-ground`, `together`.

## Components

- `SelectionIndicator`
  - `group?: string`: A name that several tracks share, such as on different screens, so that the ground glides from one to the other.

## Sample

```tsx
import { SelectionIndicator } from "./selection-indicator";

<SelectionIndicator />;
```
