# list-highlight

The ground that follows the pointer and the soft one that goes to the current row, in a column of rows of your own. Put it first in the column, which is positioned and has 4 px free at its sides. A row takes the ink as far as the ground lies under it and turns bold once it has arrived; `--highlight-row-ink` is the ink of the other rows, and `ui-bold-room` with `data-text` keeps the room of a bold name.

Not for: `sidebar`; it has it. A row of segments or tabs (`selection-indicator`).

```sh
npx shadcn@latest add fang2hou/mochi/list-highlight
```

Files: `list-highlight.tsx`, `list-highlight.css`. Comes with: `soft-ground`, `soft-plates`, `together`. npm: `motion@^14.14.0`.

## Components

- `ListHighlight`

## Sample

```tsx
import { ListHighlight } from "./list-highlight";

<ListHighlight />;
```
