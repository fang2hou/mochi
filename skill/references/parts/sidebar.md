# sidebar

Grouped, searchable app or site navigation beside the main content; wrap with `SidebarProvider` and place `SidebarTrigger` in the header. `collapsible` hides it via the trigger, Cmd+B, or Ctrl+B, showing an overlay when hovering the edge while collapsed. `resizable` lets users drag the edge to resize between `minWidth` and `maxWidth`: set `minWidth` to the width at which the longest row fits on one line. With `collapsible`, dragging well past it or pressing the arrow key once more hides the sidebar, and the trigger reopens it at the last width. `storageKey` persists both states, and narrow viewports switch to a drawer automatically. `description` puts a second line below the name of a row, and with `trailingWraps` what stands at its end goes below a long name instead of leaving. `SidebarInset` holds the main page, laying out long content once instead of on every frame while expanding or collapsing.

Not for: views on one page (`tabs`), records (`list`), or commands (`menu`).

```sh
npx @fang2hou/mochi@latest add sidebar
```

Files: `sidebar.tsx`, `sidebar.css`. Comes with: `button`, `collapsible`, `drawer`, `icon`, `kbd`, `line-hand`, `list-highlight`, `option-list`, `panel-line`, `panel-sizes`, `part`, `portal-host`, `press`, `remembered`, `reveal-row`, `scroll-area`, `search-field`, `sidebar-inset`, `sidebar-peek`, `tooltip`, `ui-text`, `use-narrow`. npm: `lucide-react@^1.91.0`.

## Components

- `SidebarProvider`
  - `breakpoint?: number`: In windows narrower than this, in pixels, the sidebar is a drawer. 0 keeps it beside the page at every width.
  - `collapsible?: boolean`: Lets its button and a key hide it. Without it the button is there in narrow windows alone.
  - `resizable?: boolean`: Lets one draw its width at the edge.
  - `defaultWidth?: number`: The width it begins with, in pixels. A fixed sidebar takes its width from `--sidebar-width` instead.
  - `minWidth?: number`: The least width one can draw it to, in pixels.
  - `maxWidth?: number`: The greatest width one can draw it to, in pixels.
  - `defaultHidden?: boolean`: Hides it at the beginning. What the user has chosen before, by `storageKey`, goes first.
  - `hidden?: boolean`: Hides and shows it from outside.
  - `onHiddenChange?: (hidden: boolean) => void`: Called with the new state when it is hidden or shown.
  - `storageKey?: string`: Remembers in this browser, under this name, how wide it is and whether it is hidden.
  - `shortcut?: string | false`: The letter that hides and shows it together with Cmd or Ctrl, or `false` for none.
  - `children: ReactNode`: The sidebar and the page beside it.
- `SidebarTrigger`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `size?: ButtonSize`: `regular` in most places, `small` and `compact` for bars, rows and cards, `tiny` inside another control.
  - `tone?: IconButtonTone`: `plain` shows its ground only under the pointer, `quiet` and `secondary` always; `primary` is for the one main action.
  - `count?: number`: How many there are of it, written beside the icon: what is in the basket, what is new.
  - `tooltip?: boolean`: Shows `label` in a tooltip. Turn it off where the same words stand beside the button.
  - `tooltipAlign?: "center" | "end"`: Where the tooltip lines up; `end` for a button at the right edge of the window.
  - `tooltipSide?: "bottom" | "top"`: The side the tooltip shows on; `top` for a button with something important below it.
  - `className?: string`: Adds classes to its outermost element.
  - `label?: string`: Your own words for the button that shows and hides the sidebar.
  - `children?: ReactNode`: The icon of the button; without it the built-in one.
- `Sidebar`: plus the props of `<nav>`
  - `label?: string`: The name of the sidebar, which is also the title of the drawer.
- `SidebarInset`: plus the props of `<main>`
- `SidebarHeader`: plus the props of `<div>`
- `SidebarSearch`: plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `children?: ReactNode`: Another control in place of the search field.
  - `focusKey?: string`: A key such as `/` that leads into the field from anywhere on the page and brings in a hidden sidebar.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `clearLabel?: string`: Your own words for the button that empties the field.
  - `value?: string`: The value, where the app keeps it. Change it in `onValueChange`.
  - `defaultValue?: string`: The value it begins with; from then on it keeps it itself.
  - `onValueChange?: (value: string) => void`: Called with the new value whenever it changes.
  - `size?: FieldSize`: `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables.
  - `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`: Called with the text on Enter, but not when Enter only ends a conversion of the input method.
  - `className?: string`: Adds classes to the frame; `inputClassName` is for the text in it.
  - `style?: React.CSSProperties`: Inline styles for the frame of the field.
  - `inputClassName?: string`: Adds classes to the text in the field.
- `SidebarFooter`: plus the props of `<div>`
- `SidebarContent`: plus the props of `<div>`
- `SidebarGroup`: plus the props of `<section>`
  - `heading?: ReactNode`: The heading over its rows.
- `SidebarEmpty`: plus the props of `<p>`
- `SidebarItem`: plus the props of `<a>` and `render`
  - `current?: boolean`: Marks the row of the page one is on.
  - `icon?: LucideIcon`: The icon before the name.
  - `trailing?: ReactNode`: A count, a badge or a spinner at the end of the row. A count goes where the name needs its room, a badge stays.
  - `trailingWraps?: boolean`: Puts what stands at the end below the name where both have no room side by side.
  - `description?: ReactNode`: What the row is for, below its name.
- `SidebarBranch`: plus the props of `<a>` and `render`
  - `label: ReactNode`: The name of the row.
  - `open?: boolean`: Opens and closes it from outside. By itself it is open where the current page is in it.
  - `defaultOpen?: boolean`: Starts open, also where the current page is not in it.
  - `onOpenChange?: (open: boolean) => void`: Called with the new state when it opens or closes.
  - `children: ReactNode`: The rows below it: items, and branches again.
  - `current?: boolean`: Marks the row of the page one is on.
  - `icon?: LucideIcon`: The icon before the name.
  - `trailing?: ReactNode`: A count, a badge or a spinner at the end of the row. A count goes where the name needs its room, a badge stays.
  - `trailingWraps?: boolean`: Puts what stands at the end below the name where both have no room side by side.
  - `description?: ReactNode`: What the row is for, below its name.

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
