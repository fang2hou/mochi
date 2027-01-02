# sidebar

Grouped, searchable app or site navigation beside the main content; wrap with `SidebarProvider` and place `SidebarTrigger` in the header. `collapsible` hides it via the trigger, Cmd+B, or Ctrl+B, showing an overlay when hovering the edge while collapsed. `resizable` lets users drag the edge to resize between `minWidth` and `maxWidth`: set `minWidth` to the width at which the longest row fits on one line. With `collapsible`, dragging well past it or pressing the arrow key once more hides the sidebar, and the trigger reopens it at the last width. `storageKey` persists both states, and narrow viewports switch to a drawer automatically. `description` puts a second line below the name of a row, and with `trailingWraps` what stands at its end goes below a long name instead of leaving. `SidebarInset` holds the main page, laying out long content once instead of on every frame while expanding or collapsing.

Not for: views on one page (`tabs`), records (`list`), or commands (`menu`).

```sh
npx @fang2hou/mochi@latest add sidebar
```

Files: `sidebar.tsx`, `sidebar.css`. Comes with: `button`, `collapsible`, `drawer`, `icon`, `kbd`, `line-hand`, `list-highlight`, `option-list`, `panel-line`, `panel-sizes`, `part`, `portal-host`, `press`, `remembered`, `reveal-row`, `scroll-area`, `search-field`, `sidebar-inset`, `sidebar-peek`, `tooltip`, `ui-text`, `use-narrow`. npm: `lucide-react@^1.91.0`.

## Components

- `SidebarProvider`
  - `breakpoint?: number`: The viewport width in pixels below which the sidebar becomes a drawer. Pass 0 to keep it inline at all widths.
  - `collapsible?: boolean`: Allows toggling the sidebar via its trigger button and keyboard shortcut. By default, the trigger appears only on narrow viewports.
  - `resizable?: boolean`: Allows dragging the sidebar edge to resize its width.
  - `defaultWidth?: number`: The initial width, in pixels. Non-resizable sidebars read `--sidebar-width` instead.
  - `minWidth?: number`: The minimum draggable width, in pixels.
  - `maxWidth?: number`: The maximum draggable width, in pixels.
  - `defaultHidden?: boolean`: Hides the sidebar initially. Any saved preference under `storageKey` takes precedence.
  - `hidden?: boolean`: Controls whether the sidebar is hidden.
  - `onHiddenChange?: (hidden: boolean) => void`: Called with the updated hidden state whenever the sidebar is shown or hidden.
  - `storageKey?: string`: Persists the sidebar width and hidden state in browser storage under this key.
  - `shortcut?: string | false`: The key paired with Cmd or Ctrl to toggle the sidebar, or `false` to disable the shortcut.
  - `children: ReactNode`: The sidebar and the adjacent page content.
- `SidebarTrigger`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `size?: ButtonSize`: The button dimensions: `regular` by default, `small` or `compact` in toolbars, rows, and cards, and `tiny` nested inside another control.
  - `tone?: IconButtonTone`: Visual style: `plain` shows a background only on hover, `quiet` and `secondary` always show a background, and `primary` marks the main action.
  - `count?: number`: A numeric badge shown next to the icon, such as cart items or unread notifications.
  - `tooltip?: boolean`: Displays `label` in a tooltip on hover. Set to `false` when the same label is already visible nearby.
  - `tooltipAlign?: "center" | "end"`: Horizontal alignment of the tooltip; use `end` near the right viewport edge.
  - `tooltipSide?: "bottom" | "top"`: Preferred side for the tooltip; use `top` when important content sits directly below the button.
  - `className?: string`: Adds CSS classes to the root element.
  - `label?: string`: Overrides the default label of the button that toggles the sidebar.
  - `children?: ReactNode`: Custom icon for the trigger button. Defaults to the built-in icon.
- `Sidebar`: plus the props of `<nav>`
  - `label?: string`: The accessible name of the sidebar, also used as the drawer title.
- `SidebarInset`: plus the props of `<main>`
- `SidebarHeader`: plus the props of `<div>`
- `SidebarSearch`: plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `children?: ReactNode`: A custom control rendered in place of the search input.
  - `focusKey?: string`: A shortcut key such as `/` that focuses the input from anywhere on the page, revealing the sidebar if hidden.
  - `label?: string`: Overrides the default accessible name.
  - `clearLabel?: string`: Overrides the default label of the clear button.
  - `value?: string`: The controlled input value. Update it in `onValueChange`.
  - `defaultValue?: string`: The initial input value, when uncontrolled.
  - `onValueChange?: (value: string) => void`: Called with the next value whenever the selection changes.
  - `size?: FieldSize`: Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and tables.
  - `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`: Called with the current text on Enter, ignoring Enter presses that finish IME composition.
  - `className?: string`: CSS classes added to the outer field wrapper; use `inputClassName` for the inner input.
  - `style?: React.CSSProperties`: Inline styles applied to the outer field wrapper.
  - `inputClassName?: string`: Adds CSS classes to the inner text input element.
- `SidebarFooter`: plus the props of `<div>`
- `SidebarContent`: plus the props of `<div>`
- `SidebarGroup`: plus the props of `<section>`
  - `heading?: ReactNode`: Section heading displayed above the group's items.
- `SidebarEmpty`: plus the props of `<p>`
- `SidebarItem`: plus the props of `<a>` and `render`
  - `current?: boolean`: Marks the item corresponding to the current page.
  - `icon?: LucideIcon`: Icon displayed before the item label.
  - `trailing?: ReactNode`: Trailing content such as a count, badge, or spinner. Counts hide when the label needs space, whereas badges stay visible.
  - `trailingWraps?: boolean`: Wraps the trailing content onto a line below the label when horizontal space runs out.
  - `description?: ReactNode`: Secondary text describing the row below its label.
- `SidebarBranch`: plus the props of `<a>` and `render`
  - `label: ReactNode`: The primary label of the row.
  - `open?: boolean`: Controls the expanded state. By default, expands automatically when it contains the current page.
  - `defaultOpen?: boolean`: Expands the branch initially, even when it does not contain the current page.
  - `onOpenChange?: (open: boolean) => void`: Called with the next open state when it opens or closes.
  - `children: ReactNode`: Nested rows inside the branch, including items and further branches.
  - `current?: boolean`: Marks the item corresponding to the current page.
  - `icon?: LucideIcon`: Icon displayed before the item label.
  - `trailing?: ReactNode`: Trailing content such as a count, badge, or spinner. Counts hide when the label needs space, whereas badges stay visible.
  - `trailingWraps?: boolean`: Wraps the trailing content onto a line below the label when horizontal space runs out.
  - `description?: ReactNode`: Secondary text describing the row below its label.

Also exports: `useSidebar(): SidebarState`.

## Sample

```tsx
<SidebarProvider collapsible resizable storageKey="app-sidebar">
  <header>
    <SidebarTrigger />
  </header>
  <Sidebar label="ノートの場所">
    <SidebarSearch focusKey="/" value={word} onValueChange={setWord} />
    <SidebarContent>
      <SidebarGroup heading="自分用">
        <SidebarItem href="/inbox" icon={Inbox} trailing={12} current>
          受信箱
        </SidebarItem>
        <SidebarItem href="/drafts" icon={NotebookPen}>
          下書き
        </SidebarItem>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
</SidebarProvider>
```
