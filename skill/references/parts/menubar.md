# menubar

All commands of a desktop-like app, such as an editor, in a row of menus. While one is open, the pointer and the arrow keys open its neighbor. The rows are those of `menu` under names like `MenubarItem`.

Not for: a single menu (`menu`), a website’s navigation (`navigation-menu`), or frequent actions as icons (`toolbar`).

```sh
npx @fang2hou/mochi@latest add menubar
```

Files: `menubar.tsx`, `menubar.css`. Comes with: `menu`, `part`, `press`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Menubar](https://base-ui.com/react/components/menubar).

## Components

- `Menubar`: `className?: string`; plus the props of Base UI [`Menubar`](https://base-ui.com/react/components/menubar#api-reference)
  - `disabled?: boolean`, from Base UI: Whether the whole menubar is disabled.
- `MenubarMenu`: `children?: ReactNode`; plus the props of Base UI [`Menu.Root`](https://base-ui.com/react/components/menu#root)
  - `open?: boolean`, from Base UI: Whether the menu is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the menu is initially open.
  - `modal?: boolean`, from Base UI: Determines if the menu enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Menu.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the menu is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarTrigger`: `className?: string`; plus the props of Base UI [`Menu.Trigger`](https://base-ui.com/react/components/menu#trigger)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI [`Menu.Popup`](https://base-ui.com/react/components/menu#popup), `Placement`
  - `label`: The accessible name, for a trigger that shows only an icon.
- `MenubarCheckboxItem`: `className?: string`; plus the props of Base UI [`Menu.CheckboxItem`](https://base-ui.com/react/components/menu#checkboxitem)
  - `checked?: boolean`, from Base UI: Whether the checkbox item is currently ticked.
  - `defaultChecked?: boolean`, from Base UI: Whether the checkbox item is initially ticked.
  - `onCheckedChange?: (checked: boolean, eventDetails: Menu.CheckboxItem.ChangeEventDetails) => void`, from Base UI: Event handler called when the checkbox item is ticked or unticked.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarGroup`: `className?: string`; plus the props of Base UI [`Menu.Group`](https://base-ui.com/react/components/menu#group)
- `MenubarItem`: `className?: string`, `tone?: MenuItemTone`; plus the props of Base UI [`Menu.Item`](https://base-ui.com/react/components/menu#item)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarGroupLabel`: `className?: string`; plus the props of Base UI [`Menu.GroupLabel`](https://base-ui.com/react/components/menu#grouplabel)
- `MenubarLinkItem`: `className?: string`; plus the props of Base UI [`Menu.LinkItem`](https://base-ui.com/react/components/menu#linkitem)
- `MenubarRadioGroup`: `className?: string`, `ref?: Ref<HTMLDivElement>`; plus the props of Base UI [`Menu.RadioGroup`](https://base-ui.com/react/components/menu#radiogroup)
  - `value?: Value`, from Base UI: The controlled value of the radio item that should be currently selected.
  - `defaultValue?: Value`, from Base UI: The uncontrolled value of the radio item that should be initially selected.
  - `onValueChange?: (value: Value, eventDetails: Menu.RadioGroup.ChangeEventDetails) => void`, from Base UI: Function called when the selected value changes.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarRadioItem`: `className?: string`; plus the props of Base UI [`Menu.RadioItem`](https://base-ui.com/react/components/menu#radioitem)
  - `value: any`, from Base UI: Value of the radio item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarSeparator`: `className?: string`; plus the props of Base UI [`Menu.Separator`](https://base-ui.com/react/components/menu#separator)
- `MenubarShortcut`: plus the props of `<span>`
- `MenubarSub`: plus the props of Base UI [`Menu.SubmenuRoot`](https://base-ui.com/react/components/menu#submenuroot)
  - `open?: boolean`, from Base UI: Whether the menu is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the menu is initially open.
  - `onOpenChange?: (open: boolean, eventDetails: Menu.SubmenuRoot.ChangeEventDetails) => void`, from Base UI: Event handler called when the menu is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarSubContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI [`Menu.Popup`](https://base-ui.com/react/components/menu#popup), `Placement`
  - `label`: The accessible name, for a trigger that shows only an icon.
- `MenubarSubTrigger`: `className?: string`; plus the props of Base UI [`Menu.SubmenuTrigger`](https://base-ui.com/react/components/menu#submenutrigger)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.

## Sample

```tsx
<Menubar aria-label="Commands">
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>
        New document
        <MenubarShortcut>⌘N</MenubarShortcut>
      </MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```
