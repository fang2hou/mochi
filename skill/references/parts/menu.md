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
  - `children?: ReactNode`: The trigger and the content of the menu.
  - `open?: boolean`, from Base UI: Whether the menu is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the menu is initially open.
  - `modal?: boolean`, from Base UI: Determines if the menu enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Menu.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the menu is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuTrigger`: plus the props of Base UI [`Menu.Trigger`](https://base-ui.com/react/components/menu#trigger)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuContent`: plus the props of Base UI [`Menu.Popup`](https://base-ui.com/react/components/menu#popup)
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
- `MenuItem`: plus the props of Base UI [`Menu.Item`](https://base-ui.com/react/components/menu#item)
  - `className?: string`: Adds classes to its outermost element.
  - `tone?: MenuItemTone`: `danger` colours what deletes or cannot be undone.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuLinkItem`: plus the props of Base UI [`Menu.LinkItem`](https://base-ui.com/react/components/menu#linkitem)
  - `className?: string`: Adds classes to its outermost element.
- `MenuGroup`: plus the props of Base UI [`Menu.Group`](https://base-ui.com/react/components/menu#group)
  - `className?: string`: Adds classes to its outermost element.
- `MenuGroupLabel`: plus the props of Base UI [`Menu.GroupLabel`](https://base-ui.com/react/components/menu#grouplabel)
  - `className?: string`: Adds classes to its outermost element.
- `MenuSeparator`: plus the props of Base UI [`Menu.Separator`](https://base-ui.com/react/components/menu#separator)
  - `className?: string`: Adds classes to its outermost element.
- `MenuRadioGroup`: plus the props of Base UI [`Menu.RadioGroup`](https://base-ui.com/react/components/menu#radiogroup)
  - `className?: string`: Adds classes to its outermost element.
  - `ref?: Ref<HTMLDivElement>`: Leads to its element in the page.
  - `value?: Value`, from Base UI: The controlled value of the radio item that should be currently selected.
  - `defaultValue?: Value`, from Base UI: The uncontrolled value of the radio item that should be initially selected.
  - `onValueChange?: (value: Value, eventDetails: Menu.RadioGroup.ChangeEventDetails) => void`, from Base UI: Function called when the selected value changes.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuRadioItem`: plus the props of Base UI [`Menu.RadioItem`](https://base-ui.com/react/components/menu#radioitem)
  - `className?: string`: Adds classes to its outermost element.
  - `value: any`, from Base UI: Value of the radio item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuCheckboxItem`: plus the props of Base UI [`Menu.CheckboxItem`](https://base-ui.com/react/components/menu#checkboxitem)
  - `className?: string`: Adds classes to its outermost element.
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
  - `className?: string`: Adds classes to its outermost element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuSubContent`: plus the props of Base UI [`Menu.Popup`](https://base-ui.com/react/components/menu#popup)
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
- `MenuShortcut`: plus the props of `<span>`
- `MenuRadioOptions`
  - `label: string`: The heading over the options, which also names them for a screen reader.
  - `value: Value`: The value of the option that is chosen.
  - `options: readonly { readonly value: Value; readonly label: string; }[]`: The options in their order, each with its `value` and its `label`.
  - `onValueChange?: (value: Value) => void`: Called with the new value whenever it changes.
  - `onChange?: (value: Value) => void`: The former name of `onValueChange`.
  - `separated?: boolean`: Draws a line above the heading, to part it from what stands before.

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
