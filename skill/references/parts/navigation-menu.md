# navigation-menu

The head of a website: links and names that open panels of links. All panels are one surface that glides to its next place and size. Where the names do not fit, the same items fold into a `drawer` by themselves. `columns` on the content, `icon` and `description` on a link, `active` for the current page; pass a router link through `render`.

Not for: the navigation of an app (`sidebar`), commands (`menu`, `menubar`), or sibling views (`tabs`).

```sh
npx @fang2hou/mochi@latest add navigation-menu
```

Files: `navigation-menu.tsx`, `navigation-menu.css`. Comes with: `button`, `collapsible`, `drawer`, `floating-placement`, `icon`, `part`, `portal-host`, `presence`, `press`, `together`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Navigation Menu](https://base-ui.com/react/components/navigation-menu).

## Components

- `NavigationMenu`: plus the props of Base UI [`NavigationMenu.Root`](https://base-ui.com/react/components/navigation-menu#root)
  - `label?: string`: The name of the navigation, for a screen reader.
  - `openLabel?: string`: Your own words for the button that opens the drawer where the row has no room.
  - `drawerTitle?: string`: Your own words for the title of that drawer.
  - `align?: "start" | "center" | "end"`: Which edge of the trigger the panel lines up with.
  - `style?: CSSProperties`: Inline styles for its outermost element.
  - `className?: string`: Adds classes to its outermost element.
  - `value?: Value | null`, from Base UI: The controlled value of the navigation menu item that should be currently open.
  - `defaultValue?: Value | null`, from Base UI: The uncontrolled value of the item that should be initially selected.
  - `onValueChange?: (value: Value | null, eventDetails: NavigationMenu.Root.ChangeEventDetails) => void`, from Base UI: Callback fired when the value changes.
- `NavigationMenuList`: plus the props of `<ul>`
  - `className?: string`: Adds classes to its outermost element.
- `NavigationMenuItem`: plus the props of `<li>`
  - `value?: string`: Names the item, so that the app can open it by the `value` of the menu.
  - `className?: string`: Adds classes to its outermost element.
- `NavigationMenuTrigger`: plus the props of `<button>`
  - `className?: string`: Adds classes to its outermost element.
- `NavigationMenuContent`: plus the props of `<div>`
  - `columns?: number`: How many links stand side by side in the panel. In the drawer it is always one.
  - `className?: string`: Adds classes to its outermost element.
- `NavigationMenuLink`: plus the props of `<a>` and `render`
  - `active?: boolean`: Marks the link to the page one is on.
  - `closeOnClick?: boolean`: Closes the panel or the drawer once the link is pressed.
  - `icon?: LucideIcon`: The icon before the name of the link.
  - `description?: ReactNode`: What one finds there, as a second line in the panel.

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
