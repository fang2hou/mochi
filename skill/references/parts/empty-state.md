# empty-state

Placeholder for an empty list or view, with a first action.

Not for: loading (`skeleton`) or errors (`error-banner`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz empty-state
```

Files: `empty-state.tsx`, `empty-state.css`. Comes with: `icon`, `part`. npm: `lucide-react@^1.91.0`.

## Components

- `EmptyState`: `icon?: LucideIcon | ReactElement`, `title: ReactNode`, `description?: ReactNode`, `actions?: ReactNode`; plus the props of `<div>`
  - `icon`: Or an element of 24 px, such as a `Spinner` while the first search runs.

## Sample

```tsx
import { FileText, Plus } from "lucide-react";
import { Button } from "./button";
import { EmptyState } from "./empty-state";
import { Icon } from "./icon";

<EmptyState
  icon={FileText}
  title="No documents yet"
  description="Documents you create or import appear here."
  actions={
    <>
      <Button tone="ghost">Import</Button>
      <Button tone="primary" leading={<Icon icon={Plus} />}>
        New document
      </Button>
    </>
  }
/>;
```
