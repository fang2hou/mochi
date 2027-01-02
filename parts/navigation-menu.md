# navigation-menu

The head of a website: links and names that open panels of links. All panels are one surface that glides to its next place and size. Where the names do not fit, the same items fold into a `drawer` by themselves. `columns` on the content, `icon` and `description` on a link, `active` for the current page; pass a router link through `render`.

Not for: the navigation of an app (`sidebar`), commands (`menu`, `menubar`), or sibling views (`tabs`).

```sh
npx @fang2hou/mochi@latest add navigation-menu
```

Files: `navigation-menu.tsx`, `navigation-menu.css`. Comes with: `button`, `collapsible`, `drawer`, `floating-placement`, `icon`, `part`, `portal-host`, `presence`, `press`, `together`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Navigation Menu](https://base-ui.com/react/components/navigation-menu).

## Components

- `NavigationMenu`: plus the props of Base UI [`NavigationMenu.Root`](https://base-ui.com/react/components/navigation-menu#root)
  - `label?: string`: The accessible name of the navigation landmark.
  - `openLabel?: string`: Overrides the default label of the button that opens the overflow drawer on narrow viewports.
  - `drawerTitle?: string`: Overrides the default text for the overflow drawer title.
  - `align?: "start" | "center" | "end"`: Which edge of the trigger the dropdown panel aligns with.
  - `style?: CSSProperties`: Inline styles applied to the root element.
  - `className?: string`: Adds CSS classes to the root element.
  - `value?: Value | null`, from Base UI: The controlled value of the navigation menu item that should be currently open.
  - `defaultValue?: Value | null`, from Base UI: The uncontrolled value of the item that should be initially selected.
  - `onValueChange?: (value: Value | null, eventDetails: NavigationMenu.Root.ChangeEventDetails) => void`, from Base UI: Callback fired when the value changes.
- `NavigationMenuList`: plus the props of `<ul>`
  - `className?: string`: Adds CSS classes to the root element.
- `NavigationMenuItem`: plus the props of `<li>`
  - `value?: string`: Unique item identifier used to control the open item via the menu's `value`.
  - `className?: string`: Adds CSS classes to the root element.
- `NavigationMenuTrigger`: plus the props of `<button>`
  - `className?: string`: Adds CSS classes to the root element.
- `NavigationMenuContent`: plus the props of `<div>`
  - `columns?: number`: Number of link columns in the desktop panel; the mobile drawer always uses a single column.
  - `className?: string`: Adds CSS classes to the root element.
- `NavigationMenuLink`: plus the props of `<a>` and `render`
  - `active?: boolean`: Marks the link matching the current page.
  - `closeOnClick?: boolean`: Closes the dropdown panel or drawer when the link is clicked.
  - `icon?: LucideIcon`: Icon displayed before the link label.
  - `description?: ReactNode`: Secondary description line shown below the link label inside a panel.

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
