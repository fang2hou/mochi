# menu

A menu of commands opened by a button.

Not for: form selection (`select`), or one to two actions that fit inline (`button`).

```sh
npx @fang2hou/mochi@latest add menu
```

Files: `menu.tsx`, `menu.css`. Comes with: `floating-placement`, `icon`, `part`, `portal-host`, `presence`, `press`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Menu](https://base-ui.com/react/components/menu).

## Components

- `InMenubarContext`
- `Menu`: plus the props of Base UI [`Menu.Root`](https://base-ui.com/react/components/menu#root)
  - `children?: ReactNode`: The menu trigger and popup content.
  - `open?: boolean`, from Base UI: Whether the menu is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the menu is initially open.
  - `modal?: boolean`, from Base UI: Determines if the menu enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Menu.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the menu is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuTrigger`: plus the props of Base UI [`Menu.Trigger`](https://base-ui.com/react/components/menu#trigger)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuContent`: plus the props of Base UI [`Menu.Popup`](https://base-ui.com/react/components/menu#popup)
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
- `MenuItem`: plus the props of Base UI [`Menu.Item`](https://base-ui.com/react/components/menu#item)
  - `className?: string`: Adds CSS classes to the root element.
  - `tone?: MenuItemTone`: Visual intent; use `danger` for deletions or irreversible actions.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuLinkItem`: plus the props of Base UI [`Menu.LinkItem`](https://base-ui.com/react/components/menu#linkitem)
  - `className?: string`: Adds CSS classes to the root element.
- `MenuGroup`: plus the props of Base UI [`Menu.Group`](https://base-ui.com/react/components/menu#group)
  - `className?: string`: Adds CSS classes to the root element.
- `MenuGroupLabel`: plus the props of Base UI [`Menu.GroupLabel`](https://base-ui.com/react/components/menu#grouplabel)
  - `className?: string`: Adds CSS classes to the root element.
- `MenuSeparator`: plus the props of Base UI [`Menu.Separator`](https://base-ui.com/react/components/menu#separator)
  - `className?: string`: Adds CSS classes to the root element.
- `MenuRadioGroup`: plus the props of Base UI [`Menu.RadioGroup`](https://base-ui.com/react/components/menu#radiogroup)
  - `className?: string`: Adds CSS classes to the root element.
  - `ref?: Ref<HTMLDivElement>`: Ref forwarded to the group's underlying DOM element.
  - `value?: Value`, from Base UI: The controlled value of the radio item that should be currently selected.
  - `defaultValue?: Value`, from Base UI: The uncontrolled value of the radio item that should be initially selected.
  - `onValueChange?: (value: Value, eventDetails: Menu.RadioGroup.ChangeEventDetails) => void`, from Base UI: Function called when the selected value changes.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuRadioItem`: plus the props of Base UI [`Menu.RadioItem`](https://base-ui.com/react/components/menu#radioitem)
  - `className?: string`: Adds CSS classes to the root element.
  - `value: any`, from Base UI: Value of the radio item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuCheckboxItem`: plus the props of Base UI [`Menu.CheckboxItem`](https://base-ui.com/react/components/menu#checkboxitem)
  - `className?: string`: Adds CSS classes to the root element.
  - `checked?: boolean`, from Base UI: Whether the checkbox item is currently ticked.
  - `defaultChecked?: boolean`, from Base UI: Whether the checkbox item is initially ticked.
  - `onCheckedChange?: (checked: boolean, eventDetails: Menu.CheckboxItem.ChangeEventDetails) => void`, from Base UI: Event handler called when the checkbox item is ticked or unticked.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuSub`: plus the props of Base UI [`Menu.SubmenuRoot`](https://base-ui.com/react/components/menu#submenuroot)
  - `open?: boolean`, from Base UI: Whether the menu is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the menu is initially open.
  - `onOpenChange?: (open: boolean, eventDetails: Menu.SubmenuRoot.ChangeEventDetails) => void`, from Base UI: Event handler called when the menu is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuSubTrigger`: plus the props of Base UI [`Menu.SubmenuTrigger`](https://base-ui.com/react/components/menu#submenutrigger)
  - `className?: string`: Adds CSS classes to the root element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuSubContent`: plus the props of Base UI [`Menu.Popup`](https://base-ui.com/react/components/menu#popup)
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
- `MenuShortcut`: plus the props of `<span>`
- `MenuRadioOptions`
  - `label: string`: Section heading above the radio group, also used as its accessible name.
  - `value: Value`: The value of the selected radio option.
  - `options: readonly { readonly value: Value; readonly label: string; }[]`: Ordered radio options, each with a `value` and `label`.
  - `onValueChange?: (value: Value) => void`: Called with the next value whenever the selection changes.
  - `onChange?: (value: Value) => void`: Deprecated alias for `onValueChange`.
  - `separated?: boolean`: Renders a divider line above the heading to separate it from preceding items.

## Types

- `PortalContainer`: `HTMLElement | ShadowRoot`
- `MenuItemTone`: `"default" | "danger"`

## Sample

```tsx
import { FileDown, FileText, Plus } from "lucide-react";
import { Button } from "./button";
import { Icon } from "./icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./menu";

<Menu>
  <MenuTrigger
    render={<Button tone="primary" leading={<Icon icon={Plus} />} />}
  >
    New
  </MenuTrigger>
  <MenuContent align="start">
    <MenuItem>
      <Icon icon={FileText} />
      Blank note
    </MenuItem>
    <MenuItem>
      <Icon icon={FileDown} />
      Import file
    </MenuItem>
  </MenuContent>
</Menu>;
```
