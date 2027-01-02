# resizable

Horizontal or vertical split panels resized by dragging or with the keyboard, such as a list-detail view: `ResizablePanelGroup`, `ResizablePanel` (sized in pixels or percentages), and `ResizableHandle`. The group binds `ResizableHandle` to its adjacent panels; `PanelResizeHandle` is the lower-level control for layouts that manage their own sizes. `collapsible` collapses a panel to zero, or to an icon rail with `collapsedSize`, where a `List` shows only icons, `count` as a dot, and `ListLabel` as a divider. Size the rail to the icon plus horizontal spacing (56 px for 16 px icons in rows with 8 px padding), and wrap rows in a `Tooltip` when `onCollapsedChange` reports that the panel is collapsed. Use a rail for a few familiar destinations with distinct icons; collapse uniform lists like messages or files to zero. `ResizablePanelHeader` renders the panel title and collapse button, and `storageKey` persists sizes.

Not for: app navigation (`sidebar`, which includes resize), or responsive multi-column layouts (`page`).

```sh
npx @fang2hou/mochi@latest add resizable
```

Files: `resizable.tsx`, `resizable.css`. Comes with: `panel-group`, `panel-line`, `panel-sizes`, `part`, `ui-text`.

## Components

- `ResizablePanelGroup`: plus the props of `<div>`
  - `orientation?: PanelsOrientation`: How the panels lie: `horizontal` side by side, `vertical` one above the other.
  - `storageKey?: string`: Remembers the sizes in this browser under this name.
- `ResizablePanel`: plus the props of `<div>`
  - `defaultSize?: PanelSize`: The size it begins with, in pixels or as a share such as `30%`. Without one it takes what the others leave.
  - `minSize?: PanelSize`: The least size, in pixels or as a share of the group.
  - `maxSize?: PanelSize`: The greatest size, in pixels or as a share of the group.
  - `collapsible?: boolean`: Lets the panel fold once it is drawn well below its least size: to nothing, or to its `collapsedSize`.
  - `collapsedSize?: number`: What is left of the panel once it is folded, in pixels, such as a rail of icons. The box then says `data-collapsed` for your CSS.
  - `collapsed?: boolean`: Folds and opens the panel from outside. Opened again it has the size it had.
  - `onCollapsedChange?: (collapsed: boolean) => void`: Called once when it folds and once when it opens, also while the line is still held.
  - `size?: PanelSize`: The size in pixels or as a share, where the app keeps it. At `collapsedSize` or below the panel is folded.
  - `onSizeChange?: (size: number) => void`: Called with the size in pixels at every step while the line is drawn.
  - `onSizeCommitted?: (size: number) => void`: Called once with the size in pixels when the hand has let go or a key was pressed.
- `ResizablePanelHeader`: plus the props of `<div>`
  - `action?: ReactNode`: What stands at the end, such as the button that folds the panel.
- `ResizableHandle`: plus the props of `<div>`
  - `label?: string`: The name of the line, for a screen reader.
  - `showLine?: boolean`: Draws the line. Turn it off where the grounds of the panels part them already.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `onHeldChange?: (held: boolean) => void`: Called with `true` when the line is taken and with `false` when it is let go.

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
