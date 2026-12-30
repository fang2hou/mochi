# menubar

All commands of a desktop-like app, such as an editor, in a row of menus. While one is open, the pointer and the arrow keys open its neighbor. The rows are those of `menu` under names like `MenubarItem`.

Not for: a single menu (`menu`), a website’s navigation (`navigation-menu`), or frequent actions as icons (`toolbar`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz menubar
```

Files: `menubar.tsx`, `menubar.css`. Comes with: `menu`, `part`, `press`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Menubar`: `className?: string`; plus the props of Base UI `Menubar`
- `MenubarMenu`: `children?: ReactNode`; plus the props of Base UI `Menu.Root`
- `MenubarTrigger`: `className?: string`; plus the props of Base UI `Menu.Trigger`
- `MenubarContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI `Menu.Popup`, `Placement`
  - `label`: The accessible name, for a trigger that shows only an icon.
- `MenubarCheckboxItem`: `className?: string`; plus the props of Base UI `Menu.CheckboxItem`
- `MenubarGroup`: `className?: string`; plus the props of Base UI `Menu.Group`
- `MenubarItem`: `className?: string`, `tone?: MenuItemTone`; plus the props of Base UI `Menu.Item`
- `MenubarGroupLabel`: `className?: string`; plus the props of Base UI `Menu.GroupLabel`
- `MenubarLinkItem`: `className?: string`; plus the props of Base UI `Menu.LinkItem`
- `MenubarRadioGroup`: `className?: string`, `ref?: Ref<HTMLDivElement>`; plus the props of Base UI `Menu.RadioGroup`
- `MenubarRadioItem`: `className?: string`; plus the props of Base UI `Menu.RadioItem`
- `MenubarSeparator`: `className?: string`; plus the props of Base UI `Menu.Separator`
- `MenubarShortcut`: plus the props of `<span>`
- `MenubarSub`: plus the props of Base UI `Menu.SubmenuRoot`
- `MenubarSubContent`: `className?: string`, `label?: string`, `container?: PortalContainer`, `positionerClassName?: string`; plus the props of Base UI `Menu.Popup`, `Placement`
  - `label`: The accessible name, for a trigger that shows only an icon.
- `MenubarSubTrigger`: `className?: string`; plus the props of Base UI `Menu.SubmenuTrigger`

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
