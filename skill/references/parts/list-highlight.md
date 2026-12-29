# list-highlight

Hover and subtle active-row backgrounds for a custom vertical list. Place first in a positioned column with 4 px horizontal padding. Row text changes color as the background overlaps it and turns bold on arrival; `--highlight-row-ink` colors other rows, and `ui-bold-room` with `data-text` prevents layout shift.

Not for: `sidebar` (built in), or segments and tabs (`selection-indicator`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz list-highlight
```

Files: `list-highlight.tsx`, `list-highlight.css`. Comes with: `soft-ground`, `soft-plates`, `together`. npm: `motion@^14.14.0`.

## Components

- `ListHighlight`

## Sample

```tsx
import { ListHighlight } from "./list-highlight";

<ListHighlight />;
```
