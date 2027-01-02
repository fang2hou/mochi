# toolbar

Row of controls for one target with arrow-key navigation.

Not for: page-level actions (`page-header`).

```sh
npx @fang2hou/mochi@latest add toolbar
```

Files: `toolbar.tsx`, `toolbar.css`. Comes with: `button`, `icon`, `part`, `press`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Toolbar](https://base-ui.com/react/components/toolbar).

## Components

- `Toolbar`: `className?: string`; plus the props of Base UI [`Toolbar.Root`](https://base-ui.com/react/components/toolbar#root)
  - `disabled?: boolean`, from Base UI
- `ToolbarGroup`: `className?: string`; plus the props of Base UI [`Toolbar.Group`](https://base-ui.com/react/components/toolbar#group)
  - `disabled?: boolean`, from Base UI: When `true` all toolbar items in the group are disabled.
- `ToolbarSeparator`: `className?: string`; plus the props of Base UI [`Toolbar.Separator`](https://base-ui.com/react/components/toolbar#separator)
- `ToolbarIconButton`: `icon: LucideIcon`, `label: string`, `pressed?: boolean`; plus the props of Base UI [`Toolbar.Button`](https://base-ui.com/react/components/toolbar#button)
  - `pressed`: For a tool that is on or off; leave it out for one that only acts.
  - `disabled?: boolean`, from Base UI: When `true` the item is disabled.
- `ToolbarButton`: `leading?: ReactNode`, `trailing?: ReactNode`, `className?: string`; plus the props of Base UI [`Toolbar.Button`](https://base-ui.com/react/components/toolbar#button)
  - `disabled?: boolean`, from Base UI: When `true` the item is disabled.
- `ToolbarLink`: `className?: string`; plus the props of Base UI [`Toolbar.Link`](https://base-ui.com/react/components/toolbar#link)
- `ToolbarInput`: `className?: string`; plus the props of Base UI [`Toolbar.Input`](https://base-ui.com/react/components/toolbar#input)
  - `disabled?: boolean`, from Base UI: When `true` the item is disabled.

## Sample

```tsx
import { Redo2, Undo2 } from "lucide-react";
import {
  Toolbar,
  ToolbarButton,
  ToolbarIconButton,
  ToolbarSeparator,
} from "./toolbar";

<Toolbar aria-label="Formatting">
  <ToolbarIconButton icon={Undo2} label="Undo" />
  <ToolbarIconButton icon={Redo2} label="Redo" />
  <ToolbarSeparator />
  <ToolbarButton>Heading 2</ToolbarButton>
</Toolbar>;
```
