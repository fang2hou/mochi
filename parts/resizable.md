# resizable

Horizontal or vertical split panels resized by dragging or with the keyboard, such as a list-detail view: `ResizablePanelGroup`, `ResizablePanel` (sized in pixels or percentages), and `ResizableHandle`. The group binds `ResizableHandle` to its adjacent panels; `PanelResizeHandle` is the lower-level control for layouts that manage their own sizes. `collapsible` collapses a panel to zero, or to an icon rail with `collapsedSize`, where a `List` shows only icons, `count` as a dot, and `ListLabel` as a divider. Size the rail to the icon plus horizontal spacing (56 px for 16 px icons in rows with 8 px padding), and wrap rows in a `Tooltip` when `onCollapsedChange` reports that the panel is collapsed. Use a rail for a few familiar destinations with distinct icons; collapse uniform lists like messages or files to zero. `ResizablePanelHeader` renders the panel title and collapse button, and `storageKey` persists sizes.

Not for: app navigation (`sidebar`, which includes resize), or responsive multi-column layouts (`page`).

```sh
npx @fang2hou/mochi@latest add resizable
```

Files: `resizable.tsx`, `resizable.css`. Comes with: `panel-group`, `panel-line`, `panel-sizes`, `part`, `ui-text`.

## Components

- `ResizablePanelGroup`: plus the props of `<div>`
  - `orientation?: PanelsOrientation`: Panel arrangement: `horizontal` places panels side by side, and `vertical` stacks them.
  - `storageKey?: string`: Persists panel sizes in browser storage under this key.
- `ResizablePanel`: plus the props of `<div>`
  - `defaultSize?: PanelSize`: The initial size, in pixels or as a percentage such as `30%`. Defaults to sharing the remaining space.
  - `minSize?: PanelSize`: The minimum size, in pixels or as a percentage of the group.
  - `maxSize?: PanelSize`: The maximum size, in pixels or as a percentage of the group.
  - `collapsible?: boolean`: Allows collapsing the panel when dragged well past its minimum size, down to zero or `collapsedSize`.
  - `collapsedSize?: number`: The remaining width or height when collapsed, in pixels, such as for an icon rail. Sets `data-collapsed` on the root element for styling.
  - `collapsed?: boolean`: Controls the collapsed state externally. Reopening restores the previous size.
  - `onCollapsedChange?: (collapsed: boolean) => void`: Called when the panel collapses or expands, including mid-drag.
  - `size?: PanelSize`: The controlled size, in pixels or as a percentage. Values at or below `collapsedSize` collapse the panel.
  - `onSizeChange?: (size: number) => void`: Called continuously with the size in pixels while dragging the divider.
  - `onSizeCommitted?: (size: number) => void`: Called once with the size in pixels when dragging ends or after a keyboard resize.
- `ResizablePanelHeader`: plus the props of `<div>`
  - `action?: ReactNode`: Trailing content in the header, such as a collapse button.
- `ResizableHandle`: plus the props of `<div>`
  - `label?: string`: The accessible name of the resize divider.
  - `showLine?: boolean`: Renders a visible divider line; disable it when distinct panel backgrounds already separate them.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `onHeldChange?: (held: boolean) => void`: Called with `true` when dragging starts and `false` when released.

## Types

- `PanelsOrientation`: `"horizontal" | "vertical"`

## Sample

```tsx
<ResizablePanelGroup storageKey="letters" style={{ height: 440 }}>
  <ResizablePanel defaultSize={280} minSize={200} maxSize={420} collapsible>
    <LetterList />
  </ResizablePanel>
  <ResizableHandle />
  <ResizablePanel minSize={320}>
    <Letter />
  </ResizablePanel>
</ResizablePanelGroup>

// A rail of icons. The padding stands around the list, never as a margin on it.
<ResizablePanel
  collapsible
  collapsedSize={56}
  minSize={176}
  collapsed={folded}
  onCollapsedChange={setFolded}
>
  <nav style={{ padding: "var(--space-4)" }}>
    <List size="compact" highlight>
      <ListItem>
        <Tooltip label="受信箱" side="inline-end" disabled={!folded}>
          <ListRow selected>
            <Icon icon={Inbox} />
            <ListText title="受信箱" count={12} />
          </ListRow>
        </Tooltip>
      </ListItem>
    </List>
  </nav>
</ResizablePanel>
```
