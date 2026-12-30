# resizable

Horizontal or vertical split panels resized by dragging or with the keyboard, such as a list-detail view: `ResizablePanelGroup`, `ResizablePanel` (sized in pixels or percentages), and `ResizableHandle`. The group binds `ResizableHandle` to its adjacent panels; `PanelResizeHandle` is the lower-level control for layouts that manage their own sizes. `collapsible` collapses a panel to zero, or to an icon rail with `collapsedSize`, where a `List` shows only icons, `count` as a dot, and `ListLabel` as a divider. Size the rail to the icon plus horizontal spacing (56 px for 16 px icons in rows with 8 px padding), and wrap rows in a `Tooltip` when `onCollapsedChange` reports that the panel is collapsed. Use a rail for a few familiar destinations with distinct icons; collapse uniform lists like messages or files to zero. `ResizablePanelHeader` renders the panel title and collapse button, and `storageKey` persists sizes.

Not for: app navigation (`sidebar`, which includes resize), or responsive multi-column layouts (`page`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz resizable
```

Files: `resizable.tsx`, `resizable.css`. Comes with: `panel-group`, `panel-line`, `panel-sizes`, `part`, `ui-text`.

## Components

- `ResizablePanelGroup`: `orientation?: PanelsOrientation`, `storageKey?: string`; plus the props of `<div>`
  - `orientation`: Side by side, or one above the other.
  - `storageKey`: Remembers the sizes in this browser under this name.
- `ResizablePanel`: `defaultSize?: PanelSize`, `minSize?: PanelSize`, `maxSize?: PanelSize`, `collapsible?: boolean`, `collapsedSize?: number`, `collapsed?: boolean`, `onCollapsedChange?: (collapsed: boolean) => void`, `size?: PanelSize`, `onSizeChange?: (size: number) => void`, `onSizeCommitted?: (size: number) => void`; plus the props of `<div>`
  - `defaultSize`: In pixels, or as a share of the group such as "30%". Without one the panel takes what the others leave.
  - `collapsible`: Drawn well below its least size it folds: to nothing, or to its `collapsedSize`.
  - `collapsedSize`: In pixels, what is left of it once folded, such as a rail of icons. A `List` in it takes that form by itself; for your own CSS the box says `data-collapsed`, and `--panel-short` is how much less there is seen than laid out.
  - `collapsed`: Folded or not, from outside. Opened again it has the size it had.
  - `onCollapsedChange`: Once when it folds and once when it opens, also while the line is still held.
  - `size`: The size from outside; one that is not above `collapsedSize` is a folded panel.
  - `onSizeChange`: In pixels, with every step while the line is drawn; `collapsedSize` when the panel is folded.
  - `onSizeCommitted`: The same once, when the hand has let go or a key was pressed.
- `ResizablePanelHeader`: `action?: ReactNode`; plus the props of `<div>`
  - `action`: What stands at the end, such as the button that folds the panel.
- `ResizableHandle`: `label?: string`, `showLine?: boolean`, `disabled?: boolean`, `onHeldChange?: (held: boolean) => void`; plus the props of `<div>`
  - `label`: Its name for a screen reader.
  - `showLine`: Off where the grounds of the panels part them already.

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
