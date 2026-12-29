# action-bar

Actions on a selection, floating over the content.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz action-bar
```

Files: `action-bar.tsx`, `action-bar.css`. Comes with: `part`.

## Components

- `ActionBar`: `open?: boolean`, `framed?: boolean`; plus the props of `<div>`
  - `framed`: Its parts lie on one surface instead of floating each on its own.
- `ActionBarText`: plus the props of `<span>`

## Sample

```tsx
import { FolderInput, Trash2, X } from "lucide-react";
import { ActionBar, ActionBarText } from "./action-bar";
import { Button, IconButton } from "./button";
import { Icon } from "./icon";

<ActionBar framed open={open}>
  <ActionBarText>3 selected</ActionBarText>
  <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
    Move
  </Button>
  <Button tone="danger-tint" size="small" leading={<Icon icon={Trash2} />}>
    Delete
  </Button>
  <IconButton
    label="Clear selection"
    tone="plain"
    size="small"
    tooltipSide="top"
    onClick={() => setOpen(false)}
  >
    <Icon icon={X} />
  </IconButton>
</ActionBar>;
```
