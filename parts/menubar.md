# menubar

All commands of a desktop-like app, such as an editor, in a row of menus. While one is open, the pointer and the arrow keys open its neighbor. The rows are those of `menu` under names like `MenubarItem`.

Not for: a single menu (`menu`), a website’s navigation (`navigation-menu`), or frequent actions as icons (`toolbar`).

```sh
npx @fang2hou/mochi@latest add menubar
```

Files: `menubar.tsx`, `menubar.css`. Comes with: `menu`, `part`, `press`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Menubar](https://base-ui.com/react/components/menubar).

## Components

- `Menubar`: plus the props of Base UI [`Menubar`](https://base-ui.com/react/components/menubar#api-reference)
  - `className?: string`: Adds CSS classes to the root element.
  - `disabled?: boolean`, from Base UI: Whether the whole menubar is disabled.
- `MenubarMenu`: plus the props of Base UI [`Menu.Root`](https://base-ui.com/react/components/menu#root)
  - `children?: ReactNode`: The menu trigger and popup content.
  - `open?: boolean`, from Base UI: Whether the menu is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the menu is initially open.
  - `modal?: boolean`, from Base UI: Determines if the menu enters a modal state when open.
  - `onOpenChange?: (open: boolean, eventDetails: Menu.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the menu is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarTrigger`: plus the props of Base UI [`Menu.Trigger`](https://base-ui.com/react/components/menu#trigger)
  - `className?: string`: Adds CSS classes to the root element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarContent`: plus the props of Base UI [`Menu.Popup`](https://base-ui.com/react/components/menu#popup)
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
- `MenubarCheckboxItem`: plus the props of Base UI [`Menu.CheckboxItem`](https://base-ui.com/react/components/menu#checkboxitem)
  - `className?: string`: Adds CSS classes to the root element.
  - `checked?: boolean`, from Base UI: Whether the checkbox item is currently ticked.
  - `defaultChecked?: boolean`, from Base UI: Whether the checkbox item is initially ticked.
  - `onCheckedChange?: (checked: boolean, eventDetails: Menu.CheckboxItem.ChangeEventDetails) => void`, from Base UI: Event handler called when the checkbox item is ticked or unticked.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarGroup`: plus the props of Base UI [`Menu.Group`](https://base-ui.com/react/components/menu#group)
  - `className?: string`: Adds CSS classes to the root element.
- `MenubarItem`: plus the props of Base UI [`Menu.Item`](https://base-ui.com/react/components/menu#item)
  - `className?: string`: Adds CSS classes to the root element.
  - `tone?: MenuItemTone`: Visual intent; use `danger` for deletions or irreversible actions.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarGroupLabel`: plus the props of Base UI [`Menu.GroupLabel`](https://base-ui.com/react/components/menu#grouplabel)
  - `className?: string`: Adds CSS classes to the root element.
- `MenubarLinkItem`: plus the props of Base UI [`Menu.LinkItem`](https://base-ui.com/react/components/menu#linkitem)
  - `className?: string`: Adds CSS classes to the root element.
- `MenubarRadioGroup`: plus the props of Base UI [`Menu.RadioGroup`](https://base-ui.com/react/components/menu#radiogroup)
  - `className?: string`: Adds CSS classes to the root element.
  - `ref?: Ref<HTMLDivElement>`: Ref forwarded to the group's underlying DOM element.
  - `value?: Value`, from Base UI: The controlled value of the radio item that should be currently selected.
  - `defaultValue?: Value`, from Base UI: The uncontrolled value of the radio item that should be initially selected.
  - `onValueChange?: (value: Value, eventDetails: Menu.RadioGroup.ChangeEventDetails) => void`, from Base UI: Function called when the selected value changes.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarRadioItem`: plus the props of Base UI [`Menu.RadioItem`](https://base-ui.com/react/components/menu#radioitem)
  - `className?: string`: Adds CSS classes to the root element.
  - `value: any`, from Base UI: Value of the radio item.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarSeparator`: plus the props of Base UI [`Menu.Separator`](https://base-ui.com/react/components/menu#separator)
  - `className?: string`: Adds CSS classes to the root element.
- `MenubarShortcut`: plus the props of `<span>`
- `MenubarSub`: plus the props of Base UI [`Menu.SubmenuRoot`](https://base-ui.com/react/components/menu#submenuroot)
  - `open?: boolean`, from Base UI: Whether the menu is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the menu is initially open.
  - `onOpenChange?: (open: boolean, eventDetails: Menu.SubmenuRoot.ChangeEventDetails) => void`, from Base UI: Event handler called when the menu is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `MenubarSubContent`: plus the props of Base UI [`Menu.Popup`](https://base-ui.com/react/components/menu#popup)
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
- `MenubarSubTrigger`: plus the props of Base UI [`Menu.SubmenuTrigger`](https://base-ui.com/react/components/menu#submenutrigger)
  - `className?: string`: Adds CSS classes to the root element.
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
