# navigation-menu

The head of a website: links and names that open panels of links. All panels are one surface that glides to its next place and size. Where the names do not fit, the same items fold into a `drawer` by themselves. `columns` on the content, `icon` and `description` on a link, `active` for the current page; pass a router link through `render`.

Not for: the navigation of an app (`sidebar`), commands (`menu`, `menubar`), or sibling views (`tabs`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz navigation-menu
```

Files: `navigation-menu.tsx`, `navigation-menu.css`. Comes with: `button`, `collapsible`, `drawer`, `floating-placement`, `icon`, `part`, `portal-host`, `presence`, `press`, `together`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `NavigationMenu`: `label?: string`, `openLabel?: string`, `drawerTitle?: string`, `align?: NavigationMenu.Positioner.Props["align"]`, `style?: CSSProperties`, `className?: string`; plus the props of Base UI `NavigationMenu.Root`
  - `label`: The spoken name of the navigation.
  - `openLabel`: The button and the title of the drawer that takes the place of the row.
- `NavigationMenuList`: `className?: string`; plus the props of `<ul>`
- `NavigationMenuItem`: `value?: string`, `className?: string`; plus the props of `<li>`
- `NavigationMenuTrigger`: `className?: string`; plus the props of `<button>`
- `NavigationMenuContent`: `columns?: number`, `className?: string`; plus the props of `<div>`
  - `columns`: How many links stand side by side. In the drawer it is always one.
- `NavigationMenuLink`: `active?: boolean`, `closeOnClick?: boolean`, `icon?: LucideIcon`, `description?: ReactNode`; plus the props of `<a>` and `render`
  - `active`: The page one is on.

## Sample

```tsx
<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Product</NavigationMenuTrigger>
      <NavigationMenuContent columns={2}>
        <NavigationMenuLink href="/calendar" description="Meetings and rooms">
          Calendar
        </NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="/pricing">Pricing</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
```
