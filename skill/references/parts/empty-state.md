# empty-state

Placeholder for an empty list or view, with a first action.

Not for: loading (`skeleton`) or errors (`notice`).

```sh
npx @fang2hou/mochi@latest add empty-state
```

Files: `empty-state.tsx`, `empty-state.css`. Comes with: `icon`, `part`. npm: `lucide-react@^1.91.0`.

## Components

- `EmptyState`: plus the props of `<div>`
  - `icon?: LucideIcon | ReactElement`: What is empty, as an icon or an element of 24 px, such as a `Spinner` while the first search runs.
  - `title: ReactNode`: What is missing here, in a few words.
  - `description?: ReactNode`: Why it is empty or what to do about it, in a sentence.
  - `actions?: ReactNode`: Buttons below the text that help to go on.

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
