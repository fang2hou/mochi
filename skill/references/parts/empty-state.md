# empty-state

Placeholder for an empty list or view, with a first action.

Not for: loading (`skeleton`) or errors (`notice`).

```sh
npx @fang2hou/mochi@latest add empty-state
```

Files: `empty-state.tsx`, `empty-state.css`. Comes with: `icon`, `part`. npm: `lucide-react@^1.91.0`.

## Components

- `EmptyState`: plus the props of `<div>`
  - `icon?: LucideIcon | ReactElement`: A 24 px icon or element representing the empty state, such as a `Spinner` during an initial search.
  - `title: ReactNode`: A short heading stating what is missing.
  - `description?: ReactNode`: A single sentence explaining why it is empty or what to do next.
  - `actions?: ReactNode`: Action buttons shown below the text to help the user proceed.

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
