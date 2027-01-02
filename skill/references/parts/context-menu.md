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
  - `className?: string`: Adds classes to its outermost element.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `container?: PortalContainer`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.
  - `positionerClassName?: string`: Adds classes to the element that places it on the page.
- `ContextMenuCheckboxItem`: plus the props of Base UI [`Menu.CheckboxItem`](https://base-ui.com/react/components/menu#checkboxitem)
  - `className?: string`: Adds classes to its outermost element.
  - `checked?: boolean`, from Base UI: Whether the checkbox item is currently ticked.
  - `defaultChecked?: boolean`, from Base UI: Whether the checkbox item is initially ticked.
  - `onCheckedChange?: (checked: boolean, eventDetails: Menu.CheckboxItem.ChangeEventDetails) => void`, from Base UI: Event handler called when the checkbox item is ticked or unticked.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuGroup`: plus the props of Base UI [`Menu.Group`](https://base-ui.com/react/components/menu#group)
  - `className?: string`: Adds classes to its outermost element.
- `ContextMenuItem`: plus the props of Base UI [`Menu.Item`](https://base-ui.com/react/components/menu#item)
  - `className?: string`: Adds classes to its outermost element.
  - `tone?: MenuItemTone`: `danger` colours what deletes or cannot be undone.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuGroupLabel`: plus the props of Base UI [`Menu.GroupLabel`](https://base-ui.com/react/components/menu#grouplabel)
  - `className?: string`: Adds classes to its outermost element.
- `ContextMenuLinkItem`: plus the props of Base UI [`Menu.LinkItem`](https://base-ui.com/react/components/menu#linkitem)
  - `className?: string`: Adds classes to its outermost element.
- `ContextMenuRadioGroup`: plus the props of Base UI [`Menu.RadioGroup`](https://base-ui.com/react/components/menu#radiogroup)
  - `className?: string`: Adds classes to its outermost element.
  - `ref?: Ref<HTMLDivElement>`: Leads to its element in the page.
  - `value?: Value`, from Base UI: The controlled value of the radio item that should be currently selected.
  - `defaultValue?: Value`, from Base UI: The uncontrolled value of the radio item that should be initially selected.
  - `onValueChange?: (value: Value, eventDetails: Menu.RadioGroup.ChangeEventDetails) => void`, from Base UI: Function called when the selected value changes.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuRadioItem`: plus the props of Base UI [`Menu.RadioItem`](https://base-ui.com/react/components/menu#radioitem)
  - `className?: string`: Adds classes to its outermost element.
  - `value: any`, from Base UI: Value of the radio item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuSeparator`: plus the props of Base UI [`Menu.Separator`](https://base-ui.com/react/components/menu#separator)
  - `className?: string`: Adds classes to its outermost element.
- `ContextMenuShortcut`: plus the props of `<span>`
- `ContextMenuSub`: plus the props of Base UI [`Menu.SubmenuRoot`](https://base-ui.com/react/components/menu#submenuroot)
  - `open?: boolean`, from Base UI: Whether the menu is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the menu is initially open.
  - `onOpenChange?: (open: boolean, eventDetails: Menu.SubmenuRoot.ChangeEventDetails) => void`, from Base UI: Event handler called when the menu is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `ContextMenuSubContent`: plus the props of Base UI [`Menu.Popup`](https://base-ui.com/react/components/menu#popup)
  - `className?: string`: Adds classes to its outermost element.
  - `side?: "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start"`: The side it opens on. Where it has no room there, it takes the other one.
  - `align?: "start" | "center" | "end"`: The edge of the trigger it lines up with, or its middle.
  - `sideOffset?: number | OffsetFunction`: The distance to the trigger, in pixels.
  - `alignOffset?: number | OffsetFunction`: Moves it along the edge of the trigger, in pixels.
  - `anchor?: Element | null | VirtualElement | React.RefObject<Element | null> | () => Element`: What it hangs on instead of the trigger: an element, its ref or a place such as one in a text.
  - `collisionPadding?: Padding`: The room it keeps to the edge of the window, in pixels.
  - `collisionBoundary?: Boundary`: The area it stays in, such as an element. Without it that is what cuts it off, mostly the window.
  - `collisionAvoidance?: CollisionAvoidance`: What it does without room on its side: `flip` to the other side, `shift` along the edge, or `none`.
  - `sticky?: boolean`: Keeps it in view once the trigger has been scrolled away.
  - `label?: string`: The name of the menu for a screen reader, where the trigger shows only an icon.
  - `container?: PortalContainer`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.
  - `positionerClassName?: string`: Adds classes to the element that places it on the page.
- `ContextMenuSubTrigger`: plus the props of Base UI [`Menu.SubmenuTrigger`](https://base-ui.com/react/components/menu#submenutrigger)
  - `className?: string`: Adds classes to its outermost element.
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
