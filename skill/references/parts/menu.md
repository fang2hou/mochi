# menu

A menu of commands opened by a button.

Not for: form selection (`select`), or one to two actions that fit inline (`button`).

```sh
npx @fang2hou/mochi@latest add menu
```

Files: `menu.tsx`, `menu.css`. Comes with: `floating-placement`, `icon`, `part`, `portal-host`, `presence`, `press`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Menu](https://base-ui.com/react/components/menu).

## Components

- `InMenubarContext`
- `Menu`: `children?: ReactNode`; plus the props of Base UI [`Menu.Root`](https://base-ui.com/react/components/menu#root)
  - `open?: boolean`, from Base UI: Whether the menu is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the menu is initially open.
  - `modal?: boolean`, from Base UI: Determines if the menu enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Menu.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the menu is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuTrigger`: plus the props of Base UI [`Menu.Trigger`](https://base-ui.com/react/components/menu#trigger)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI [`Menu.Popup`](https://base-ui.com/react/components/menu#popup), `Placement`
  - `label`: The accessible name, for a trigger that shows only an icon.
- `MenuItem`: `className?: string`, `tone?: MenuItemTone`; plus the props of Base UI [`Menu.Item`](https://base-ui.com/react/components/menu#item)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuLinkItem`: `className?: string`; plus the props of Base UI [`Menu.LinkItem`](https://base-ui.com/react/components/menu#linkitem)
- `MenuGroup`: `className?: string`; plus the props of Base UI [`Menu.Group`](https://base-ui.com/react/components/menu#group)
- `MenuGroupLabel`: `className?: string`; plus the props of Base UI [`Menu.GroupLabel`](https://base-ui.com/react/components/menu#grouplabel)
- `MenuSeparator`: `className?: string`; plus the props of Base UI [`Menu.Separator`](https://base-ui.com/react/components/menu#separator)
- `MenuRadioGroup`: `className?: string`, `ref?: Ref<HTMLDivElement>`; plus the props of Base UI [`Menu.RadioGroup`](https://base-ui.com/react/components/menu#radiogroup)
  - `value?: Value`, from Base UI: The controlled value of the radio item that should be currently selected.
  - `defaultValue?: Value`, from Base UI: The uncontrolled value of the radio item that should be initially selected.
  - `onValueChange?: (value: Value, eventDetails: Menu.RadioGroup.ChangeEventDetails) => void`, from Base UI: Function called when the selected value changes.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuRadioItem`: `className?: string`; plus the props of Base UI [`Menu.RadioItem`](https://base-ui.com/react/components/menu#radioitem)
  - `value: any`, from Base UI: Value of the radio item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuCheckboxItem`: `className?: string`; plus the props of Base UI [`Menu.CheckboxItem`](https://base-ui.com/react/components/menu#checkboxitem)
  - `checked?: boolean`, from Base UI: Whether the checkbox item is currently ticked.
  - `defaultChecked?: boolean`, from Base UI: Whether the checkbox item is initially ticked.
  - `onCheckedChange?: (checked: boolean, eventDetails: Menu.CheckboxItem.ChangeEventDetails) => void`, from Base UI: Event handler called when the checkbox item is ticked or unticked.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuSub`: plus the props of Base UI [`Menu.SubmenuRoot`](https://base-ui.com/react/components/menu#submenuroot)
  - `open?: boolean`, from Base UI: Whether the menu is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the menu is initially open.
  - `onOpenChange?: (open: boolean, eventDetails: Menu.SubmenuRoot.ChangeEventDetails) => void`, from Base UI: Event handler called when the menu is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuSubTrigger`: `className?: string`; plus the props of Base UI [`Menu.SubmenuTrigger`](https://base-ui.com/react/components/menu#submenutrigger)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenuSubContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI [`Menu.Popup`](https://base-ui.com/react/components/menu#popup), `Placement`
  - `label`: The accessible name, for a trigger that shows only an icon.
- `MenuShortcut`: plus the props of `<span>`
- `MenuRadioOptions`: `label: string`, `value: Value`, `options: readonly { readonly value: Value; readonly label: string; }[]`, `onValueChange?: (value: Value) => void`, `onChange?: (value: Value) => void`, `separated?: boolean`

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
