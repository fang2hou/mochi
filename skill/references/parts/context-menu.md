# context-menu

Opens a menu of actions for the target on right-click or touch-and-hold.

Not for: the only way to run a command; add a `menu` too.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz context-menu
```

Files: `context-menu.tsx`. Comes with: `floating-placement`, `menu`, `part`, `portal-host`, `presence`. npm: `@base-ui/react@^1.10.0`.

## Components

- `ContextMenu`: plus the props of Base UI `ContextMenu.Root`
- `ContextMenuTrigger`: plus the props of Base UI `ContextMenu.Trigger`
- `ContextMenuContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI `ContextMenu.Popup`, `side`, `align`, `sideOffset`, `alignOffset`, `anchor`, `collisionPadding`, `collisionBoundary`, `collisionAvoidance`
- `ContextMenuCheckboxItem`: `className?: string`; plus the props of Base UI `Menu.CheckboxItem`
- `ContextMenuGroup`: `className?: string`; plus the props of Base UI `Menu.Group`
- `ContextMenuItem`: `className?: string`, `tone?: MenuItemTone`; plus the props of Base UI `Menu.Item`
- `ContextMenuGroupLabel`: `className?: string`; plus the props of Base UI `Menu.GroupLabel`
- `ContextMenuLinkItem`: `className?: string`; plus the props of Base UI `Menu.LinkItem`
- `ContextMenuRadioGroup`: `className?: string`, `ref?: Ref<HTMLDivElement>`; plus the props of Base UI `Menu.RadioGroup`
- `ContextMenuRadioItem`: `className?: string`; plus the props of Base UI `Menu.RadioItem`
- `ContextMenuSeparator`: `className?: string`; plus the props of Base UI `Menu.Separator`
- `ContextMenuShortcut`: plus the props of `<span>`
- `ContextMenuSub`: plus the props of Base UI `Menu.SubmenuRoot`
- `ContextMenuSubContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI `Menu.Popup`, `Placement`
  - `label`: The accessible name, for a trigger that shows only an icon.
- `ContextMenuSubTrigger`: `className?: string`; plus the props of Base UI `Menu.SubmenuTrigger`

## Types

- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { Button } from "./button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuTrigger,
} from "./context-menu";

<ContextMenu>
  <ContextMenuTrigger render={<Button tone="ghost" />}>
    Right-click here
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuGroup>
      <ContextMenuGroupLabel>Sort by</ContextMenuGroupLabel>
      <ContextMenuRadioGroup value={order} onValueChange={setOrder}>
        <ContextMenuRadioItem value="name">Name</ContextMenuRadioItem>
        <ContextMenuRadioItem value="date">Date</ContextMenuRadioItem>
      </ContextMenuRadioGroup>
    </ContextMenuGroup>
  </ContextMenuContent>
</ContextMenu>;
```
