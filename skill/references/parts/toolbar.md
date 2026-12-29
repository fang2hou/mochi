# toolbar

Row of controls for one target with arrow-key navigation.

Not for: page-level actions (`page-header`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz toolbar
```

Files: `toolbar.tsx`, `toolbar.css`. Comes with: `button`, `icon`, `part`, `press`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Toolbar`: `className?: string`; plus the props of Base UI `Toolbar.Root`
- `ToolbarGroup`: `className?: string`; plus the props of Base UI `Toolbar.Group`
- `ToolbarSeparator`: `className?: string`; plus the props of Base UI `Toolbar.Separator`
- `ToolbarIconButton`: `icon: LucideIcon`, `label: string`, `pressed?: boolean`; plus the props of Base UI `Toolbar.Button`
  - `pressed`: For a tool that is on or off; leave it out for one that only acts.
- `ToolbarButton`: `leading?: ReactNode`, `trailing?: ReactNode`, `className?: string`; plus the props of Base UI `Toolbar.Button`
- `ToolbarLink`: `className?: string`; plus the props of Base UI `Toolbar.Link`
- `ToolbarInput`: `className?: string`; plus the props of Base UI `Toolbar.Input`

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
