# toolbar

Row of controls for one target with arrow-key navigation.

Not for: page-level actions (`page-header`).

```sh
npx @fang2hou/mochi@latest add toolbar
```

Files: `toolbar.tsx`, `toolbar.css`. Comes with: `button`, `icon`, `part`, `press`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Toolbar](https://base-ui.com/react/components/toolbar).

## Components

- `Toolbar`: plus the props of Base UI [`Toolbar.Root`](https://base-ui.com/react/components/toolbar#root)
  - `className?: string`: Adds CSS classes to the root element.
  - `disabled?: boolean`, from Base UI
- `ToolbarGroup`: plus the props of Base UI [`Toolbar.Group`](https://base-ui.com/react/components/toolbar#group)
  - `className?: string`: Adds CSS classes to the root element.
  - `disabled?: boolean`, from Base UI: When `true` all toolbar items in the group are disabled.
- `ToolbarSeparator`: plus the props of Base UI [`Toolbar.Separator`](https://base-ui.com/react/components/toolbar#separator)
  - `className?: string`: Adds CSS classes to the root element.
- `ToolbarIconButton`: plus the props of Base UI [`Toolbar.Button`](https://base-ui.com/react/components/toolbar#button)
  - `icon: LucideIcon`: The icon representing the tool.
  - `label: string`: Describes what the tool does, announced by screen readers and shown in the tooltip.
  - `pressed?: boolean`: Indicates whether the toggleable tool is active. Omit it for stateless action buttons.
  - `disabled?: boolean`, from Base UI: When `true` the item is disabled.
- `ToolbarButton`: plus the props of Base UI [`Toolbar.Button`](https://base-ui.com/react/components/toolbar#button)
  - `leading?: ReactNode`: Content placed before the input text, such as an icon.
  - `trailing?: ReactNode`: Trailing element after the label, such as a disclosure arrow.
  - `className?: string`: Adds CSS classes to the root element.
  - `disabled?: boolean`, from Base UI: When `true` the item is disabled.
- `ToolbarLink`: plus the props of Base UI [`Toolbar.Link`](https://base-ui.com/react/components/toolbar#link)
  - `className?: string`: Adds CSS classes to the root element.
- `ToolbarInput`: plus the props of Base UI [`Toolbar.Input`](https://base-ui.com/react/components/toolbar#input)
  - `className?: string`: Adds CSS classes to the root element.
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
