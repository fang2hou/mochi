# sidebar

Grouped, searchable app or site navigation beside the main content; wrap with `SidebarProvider` and place `SidebarTrigger` in the header. `collapsible` hides it via the trigger, Cmd+B, or Ctrl+B, showing an overlay when hovering the edge while collapsed. `resizable` lets users drag the edge to resize between `minWidth` and `maxWidth`: set `minWidth` to the width at which the longest row fits on one line. With `collapsible`, dragging well past it or pressing the arrow key once more hides the sidebar, and the trigger reopens it at the last width. `storageKey` persists both states, and narrow viewports switch to a drawer automatically. `description` puts a second line below the name of a row, and with `trailingWraps` what stands at its end goes below a long name instead of leaving. `SidebarInset` holds the main page, laying out long content once instead of on every frame while expanding or collapsing.

Not for: views on one page (`tabs`), records (`list`), or commands (`menu`).

```sh
npx @fang2hou/mochi@latest add sidebar
```

Files: `sidebar.tsx`, `sidebar.css`. Comes with: `button`, `collapsible`, `drawer`, `icon`, `kbd`, `line-hand`, `list-highlight`, `option-list`, `panel-line`, `panel-sizes`, `part`, `portal-host`, `press`, `remembered`, `reveal-row`, `scroll-area`, `search-field`, `sidebar-inset`, `sidebar-peek`, `tooltip`, `ui-text`, `use-narrow`. npm: `lucide-react@^1.91.0`.

## Components

- `SidebarProvider`: `breakpoint?: number`, `collapsible?: boolean`, `resizable?: boolean`, `defaultWidth?: number`, `minWidth?: number`, `maxWidth?: number`, `defaultHidden?: boolean`, `hidden?: boolean`, `onHiddenChange?: (hidden: boolean) => void`, `storageKey?: string`, `shortcut?: string | false`, `children: ReactNode`
  - `breakpoint`: In windows narrower than this, in pixels, the sidebar is a drawer; 0 keeps it beside the page at every width.
  - `collapsible`: Its button and a key hide it, and it comes in at the edge. Without this the button is there in narrow windows alone.
  - `resizable`: Its width is drawn at the edge.
  - `defaultWidth`: A sidebar that is neither hidden nor drawn takes its width from `--sidebar-width` in the sheet.
  - `storageKey`: Remembers in this browser, under this name, how wide it is and whether it is hidden.
  - `shortcut`: Hides and shows it together with Cmd or Ctrl. One sidebar inside the page of another leaves the key to that one.
- `SidebarTrigger`: `size?: ButtonSize`, `tone?: IconButtonTone`, `count?: number`, `tooltip?: boolean`, `tooltipAlign?: "center" | "end"`, `tooltipSide?: "bottom" | "top"`, `className?: string`, `label?: string`, `children?: ReactNode`; plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `count`: How many there are of it, beside the icon: what is in the basket, what is new.
- `Sidebar`: `label?: string`; plus the props of `<nav>`
  - `label`: Its name, which is also the title of the drawer.
- `SidebarInset`: plus the props of `<main>`
- `SidebarHeader`: plus the props of `<div>`
- `SidebarSearch`: `children?: ReactNode`, `focusKey?: string`, `label?: string`, `clearLabel?: string`, `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `size?: FieldSize`, `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`, `className?: string`, `style?: React.CSSProperties`, `inputClassName?: string`; plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `children`: Another control in the place of the search field.
  - `focusKey`: A key such as "/" that leads into the field from anywhere on the page, and brings a hidden sidebar in for it.
  - `onEnter`: Enter that was meant for the field, not for the input method.
  - `className`: Both belong to the frame, `inputClassName` to the text in it.
- `SidebarFooter`: plus the props of `<div>`
- `SidebarContent`: plus the props of `<div>`
- `SidebarGroup`: `heading?: ReactNode`; plus the props of `<section>`
- `SidebarEmpty`: plus the props of `<p>`
- `SidebarItem`: `current?: boolean`, `icon?: LucideIcon`, `trailing?: ReactNode`, `trailingWraps?: boolean`, `description?: ReactNode`; plus the props of `<a>` and `render`
  - `trailing`: A short text or a count at the end of the row, there whole or not at all: the name comes first. A badge or a spinner says a state and stays; there the name gives way.
  - `trailingWraps`: What stands at the end goes below the name where both have no room side by side, and never leaves.
  - `description`: What the row is for, below its name.
- `SidebarBranch`: `label: ReactNode`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`, `children: ReactNode`, `current?: boolean`, `icon?: LucideIcon`, `trailing?: ReactNode`, `trailingWraps?: boolean`, `description?: ReactNode`; plus the props of `<a>` and `render`
  - `open`: Without them it is open where the current page is, and opens when that page comes to be in it.
  - `children`: The rows below it: items, and branches again.
  - `trailing`: A short text or a count at the end of the row, there whole or not at all: the name comes first. A badge or a spinner says a state and stays; there the name gives way.
  - `trailingWraps`: What stands at the end goes below the name where both have no room side by side, and never leaves.
  - `description`: What the row is for, below its name.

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
