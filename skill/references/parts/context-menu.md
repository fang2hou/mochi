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
- `ContextMenuContent`: plus the props of Base UI [`ContextMenu.Popup`](https://base-ui.com/react/components/context-menu#popup), `PopupPlacement`
  - `className?: string`: Adds CSS classes to the root element.
  - `label?: string`: Overrides the default accessible name.
  - `container?: PortalContainer`: The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`.
  - `positionerClassName?: string`: Adds CSS classes to the outer positioning wrapper element.
- `ContextMenuCheckboxItem`: plus the props of Base UI [`Menu.CheckboxItem`](https://base-ui.com/react/components/menu#checkboxitem)
  - `className?: string`: Adds CSS classes to the root element.
  - `checked?: boolean`, from Base UI: Whether the checkbox item is currently ticked.
  - `defaultChecked?: boolean`, from Base UI: Whether the checkbox item is initially ticked.
  - `onCheckedChange?: (checked: boolean, eventDetails: Menu.CheckboxItem.ChangeEventDetails) => void`, from Base UI: Event handler called when the checkbox item is ticked or unticked.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuGroup`: plus the props of Base UI [`Menu.Group`](https://base-ui.com/react/components/menu#group)
  - `className?: string`: Adds CSS classes to the root element.
- `ContextMenuItem`: plus the props of Base UI [`Menu.Item`](https://base-ui.com/react/components/menu#item)
  - `className?: string`: Adds CSS classes to the root element.
  - `tone?: MenuItemTone`: Visual intent; use `danger` for deletions or irreversible actions.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuGroupLabel`: plus the props of Base UI [`Menu.GroupLabel`](https://base-ui.com/react/components/menu#grouplabel)
  - `className?: string`: Adds CSS classes to the root element.
- `ContextMenuLinkItem`: plus the props of Base UI [`Menu.LinkItem`](https://base-ui.com/react/components/menu#linkitem)
  - `className?: string`: Adds CSS classes to the root element.
- `ContextMenuRadioGroup`: plus the props of Base UI [`Menu.RadioGroup`](https://base-ui.com/react/components/menu#radiogroup)
  - `className?: string`: Adds CSS classes to the root element.
  - `ref?: Ref<HTMLDivElement>`: Ref forwarded to the group's underlying DOM element.
  - `value?: Value`, from Base UI: The controlled value of the radio item that should be currently selected.
  - `defaultValue?: Value`, from Base UI: The uncontrolled value of the radio item that should be initially selected.
  - `onValueChange?: (value: Value, eventDetails: Menu.RadioGroup.ChangeEventDetails) => void`, from Base UI: Function called when the selected value changes.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuRadioItem`: plus the props of Base UI [`Menu.RadioItem`](https://base-ui.com/react/components/menu#radioitem)
  - `className?: string`: Adds CSS classes to the root element.
  - `value: any`, from Base UI: Value of the radio item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuSeparator`: plus the props of Base UI [`Menu.Separator`](https://base-ui.com/react/components/menu#separator)
  - `className?: string`: Adds CSS classes to the root element.
- `ContextMenuShortcut`: plus the props of `<span>`
- `ContextMenuSub`: plus the props of Base UI [`Menu.SubmenuRoot`](https://base-ui.com/react/components/menu#submenuroot)
  - `open?: boolean`, from Base UI: Whether the menu is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the menu is initially open.
  - `onOpenChange?: (open: boolean, eventDetails: Menu.SubmenuRoot.ChangeEventDetails) => void`, from Base UI: Event handler called when the menu is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuSubContent`: plus the props of Base UI [`Menu.Popup`](https://base-ui.com/react/components/menu#popup)
  - `className?: string`: Adds CSS classes to the root element.
  - `side?: "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start"`: Preferred side of the trigger to open on, flipping automatically when space is insufficient.
  - `align?: "start" | "center" | "end"`: Alignment along the trigger edge, or centered.
  - `sideOffset?: number | OffsetFunction`: Gap between the trigger and popup, in pixels.
  - `alignOffset?: number | OffsetFunction`: Shifts the popup along the alignment axis, in pixels.
  - `anchor?: Element | null | VirtualElement | React.RefObject<Element | null> | () => Element`: Custom positioning target overriding the trigger, accepting an element, ref, virtual element, or getter.
  - `collisionPadding?: Padding`: Minimum clearance from the collision boundary edges, in pixels.
  - `collisionBoundary?: "clipping-ancestors" | Element | Element[] | Rect`: Clipping container that constrains popup placement. Defaults to the scrolling or viewport clipping ancestor.
  - `collisionAvoidance?: SideFlipMode | SideShiftMode`: Overflow strategy when space runs out: `flip` to the opposite side, `shift` along the edge, or `none`.
  - `sticky?: boolean`: Keeps the popup visible in the viewport even after its trigger scrolls out of view.
  - `label?: string`: Accessible name for the menu when its trigger has no visible text. Read by screen readers.
  - `container?: PortalContainer`: The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`.
  - `positionerClassName?: string`: Adds CSS classes to the outer positioning wrapper element.
- `ContextMenuSubTrigger`: plus the props of Base UI [`Menu.SubmenuTrigger`](https://base-ui.com/react/components/menu#submenutrigger)
  - `className?: string`: Adds CSS classes to the root element.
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
