# tabs

Switches between related content panels. Panels never drive container width; in a shrink-to-fit parent, the tab list or explicit `width` sets it.

Not for: choosing a value (`segmented-control`), or navigating between pages (links).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/tabs
```

Files: `tabs.tsx`, `tabs.css`. Comes with: `content-transition`, `content-transition-layers`, `option-list`, `part`, `segment-layout`, `segmented`, `selection-indicator`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Tabs`: `value?: Value`, `defaultValue?: Value`, `onValueChange?: (value: Value) => void`, `className?: string`; plus the props of Base UI `Tabs.Root`
- `TabsList`: `label: string`, `size?: SegmentedSize`, `fill?: boolean`, `widths?: SegmentWidths`, `thumbGroup?: string`, `className?: string`; plus the props of Base UI `Tabs.List`
  - `widths`: Each item as wide as its own name instead of the widest: for names of clearly unequal length.
  - `thumbGroup`: Lists with the same name on different screens let the background glide from one to the other.
- `TabsTab`: `className?: string`; plus the props of Base UI `Tabs.Tab`
- `TabsPanel`: `className?: string`; plus the props of Base UI `Tabs.Panel`

## Types

- `SegmentedSize`: `"large" | "regular" | "compact"`
- `SegmentWidths`: `"equal" | "own"`

## Sample

```tsx
import { Tabs, TabsList, TabsPanel, TabsTab } from "./tabs";

<Tabs defaultValue="digest" style={{ width: 420 }}>
  <TabsList label="Switch view" widths="own">
    <TabsTab value="list">Checklist</TabsTab>
    <TabsTab value="digest">Key points</TabsTab>
    <TabsTab value="talk">Transcript</TabsTab>
    <TabsTab value="memo">Notes</TabsTab>
  </TabsList>
  <TabsPanel value="list">
    Three items to confirm: the launch date, owners for each workstream, and
    integration with existing tools.
  </TabsPanel>
  <TabsPanel value="digest">
    We agreed to send two quotes ahead of next month’s launch.
  </TabsPanel>
  <TabsPanel value="talk">
    The call opened with: “Let’s hear from actual users first.”
  </TabsPanel>
  <TabsPanel value="memo">Loop in engineering for the next sync.</TabsPanel>
</Tabs>;
```
