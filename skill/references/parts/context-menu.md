# context-menu

Opens a menu of actions for the target on right-click or touch-and-hold.

Not for: the only way to run a command; add a `menu` too.

```sh
npx @fang2hou/mochi@latest add context-menu
```

Files: `context-menu.tsx`. Comes with: `floating-placement`, `menu`, `part`, `portal-host`, `presence`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Context Menu](https://base-ui.com/react/components/context-menu).

## Components

- `ContextMenu`: plus the props of Base UI [`ContextMenu.Root`](https://base-ui.com/react/components/context-menu#root)
  - `onOpenChange?: (open: boolean, eventDetails: ContextMenu.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the menu is opened or closed.
- `ContextMenuTrigger`: plus the props of Base UI [`ContextMenu.Trigger`](https://base-ui.com/react/components/context-menu#trigger)
- `ContextMenuContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI [`ContextMenu.Popup`](https://base-ui.com/react/components/context-menu#popup), `side`, `align`, `sideOffset`, `alignOffset`, `anchor`, `collisionPadding`, `collisionBoundary`, `collisionAvoidance`
- `ContextMenuCheckboxItem`: `className?: string`; plus the props of Base UI [`Menu.CheckboxItem`](https://base-ui.com/react/components/menu#checkboxitem)
  - `checked?: boolean`, from Base UI: Whether the checkbox item is currently ticked.
  - `defaultChecked?: boolean`, from Base UI: Whether the checkbox item is initially ticked.
  - `onCheckedChange?: (checked: boolean, eventDetails: Menu.CheckboxItem.ChangeEventDetails) => void`, from Base UI: Event handler called when the checkbox item is ticked or unticked.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuGroup`: `className?: string`; plus the props of Base UI [`Menu.Group`](https://base-ui.com/react/components/menu#group)
- `ContextMenuItem`: `className?: string`, `tone?: MenuItemTone`; plus the props of Base UI [`Menu.Item`](https://base-ui.com/react/components/menu#item)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuGroupLabel`: `className?: string`; plus the props of Base UI [`Menu.GroupLabel`](https://base-ui.com/react/components/menu#grouplabel)
- `ContextMenuLinkItem`: `className?: string`; plus the props of Base UI [`Menu.LinkItem`](https://base-ui.com/react/components/menu#linkitem)
- `ContextMenuRadioGroup`: `className?: string`, `ref?: Ref<HTMLDivElement>`; plus the props of Base UI [`Menu.RadioGroup`](https://base-ui.com/react/components/menu#radiogroup)
  - `value?: Value`, from Base UI: The controlled value of the radio item that should be currently selected.
  - `defaultValue?: Value`, from Base UI: The uncontrolled value of the radio item that should be initially selected.
  - `onValueChange?: (value: Value, eventDetails: Menu.RadioGroup.ChangeEventDetails) => void`, from Base UI: Function called when the selected value changes.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuRadioItem`: `className?: string`; plus the props of Base UI [`Menu.RadioItem`](https://base-ui.com/react/components/menu#radioitem)
  - `value: any`, from Base UI: Value of the radio item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuSeparator`: `className?: string`; plus the props of Base UI [`Menu.Separator`](https://base-ui.com/react/components/menu#separator)
- `ContextMenuShortcut`: plus the props of `<span>`
- `ContextMenuSub`: plus the props of Base UI [`Menu.SubmenuRoot`](https://base-ui.com/react/components/menu#submenuroot)
  - `open?: boolean`, from Base UI: Whether the menu is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the menu is initially open.
  - `onOpenChange?: (open: boolean, eventDetails: Menu.SubmenuRoot.ChangeEventDetails) => void`, from Base UI: Event handler called when the menu is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuSubContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI [`Menu.Popup`](https://base-ui.com/react/components/menu#popup), `Placement`
  - `label`: The accessible name, for a trigger that shows only an icon.
- `ContextMenuSubTrigger`: `className?: string`; plus the props of Base UI [`Menu.SubmenuTrigger`](https://base-ui.com/react/components/menu#submenutrigger)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.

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
