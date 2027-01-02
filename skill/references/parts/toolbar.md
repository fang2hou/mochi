# toolbar

Row of controls for one target with arrow-key navigation.

Not for: page-level actions (`page-header`).

```sh
npx @fang2hou/mochi@latest add toolbar
```

Files: `toolbar.tsx`, `toolbar.css`. Comes with: `button`, `icon`, `part`, `press`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Toolbar](https://base-ui.com/react/components/toolbar).

## Components

- `Toolbar`: plus the props of Base UI [`Toolbar.Root`](https://base-ui.com/react/components/toolbar#root)
  - `className?: string`: Adds classes to its outermost element.
  - `disabled?: boolean`, from Base UI
- `ToolbarGroup`: plus the props of Base UI [`Toolbar.Group`](https://base-ui.com/react/components/toolbar#group)
  - `className?: string`: Adds classes to its outermost element.
  - `disabled?: boolean`, from Base UI: When `true` all toolbar items in the group are disabled.
- `ToolbarSeparator`: plus the props of Base UI [`Toolbar.Separator`](https://base-ui.com/react/components/toolbar#separator)
  - `className?: string`: Adds classes to its outermost element.
- `ToolbarIconButton`: plus the props of Base UI [`Toolbar.Button`](https://base-ui.com/react/components/toolbar#button)
  - `icon: LucideIcon`: The icon of the tool.
  - `label: string`: What the tool does. A screen reader says it, and the tooltip shows it.
  - `pressed?: boolean`: Says whether the tool is on. Leave it out for one that only acts.
  - `disabled?: boolean`, from Base UI: When `true` the item is disabled.
- `ToolbarButton`: plus the props of Base UI [`Toolbar.Button`](https://base-ui.com/react/components/toolbar#button)
  - `leading?: ReactNode`: Before the text, such as an icon.
  - `trailing?: ReactNode`: After the text, such as an arrow.
  - `className?: string`: Adds classes to its outermost element.
  - `disabled?: boolean`, from Base UI: When `true` the item is disabled.
- `ToolbarLink`: plus the props of Base UI [`Toolbar.Link`](https://base-ui.com/react/components/toolbar#link)
  - `className?: string`: Adds classes to its outermost element.
- `ToolbarInput`: plus the props of Base UI [`Toolbar.Input`](https://base-ui.com/react/components/toolbar#input)
  - `className?: string`: Adds classes to its outermost element.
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
