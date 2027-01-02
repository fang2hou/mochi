# tabs

Switches between related content panels. Panels never drive container width; in a shrink-to-fit parent, the tab list or explicit `width` sets it.

Not for: choosing a value (`segmented-control`), or navigating between pages (links).

```sh
npx @fang2hou/mochi@latest add tabs
```

Files: `tabs.tsx`, `tabs.css`. Comes with: `content-transition`, `content-transition-layers`, `icon`, `option-list`, `part`, `segment-forms`, `segment-layout`, `segment-name`, `segmented`, `selection-indicator`, `use-sideways-wheel`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Tabs](https://base-ui.com/react/components/tabs).

## Components

- `Tabs`: `value?: Value`, `defaultValue?: Value`, `onValueChange?: (value: Value) => void`, `className?: string`; plus the props of Base UI [`Tabs.Root`](https://base-ui.com/react/components/tabs#root)
- `TabsList`: `label: string`, `size?: SegmentedSize`, `fill?: boolean`, `widths?: SegmentWidths`, `shorten?: SegmentShortening`, `thumbGroup?: string`, `wheelSideways?: boolean`, `className?: string`; plus the props of Base UI [`Tabs.List`](https://base-ui.com/react/components/tabs#list)
  - `widths`: Each item as wide as its own name instead of the widest: for names of clearly unequal length.
  - `shorten`: Which tabs stand there in their short form until they are pointed at or have the focus: all of them once there is no room for the names, all but the chosen one, or all.
  - `thumbGroup`: Lists with the same name on different screens let the background glide from one to the other.
  - `wheelSideways`: An ordinary wheel, which only goes up and down, moves the row where it is wider than its room.
- `TabsTab`: `className?: string`, `short?: SegmentShort`, `iconColor?: IconColor`, `children?: string`; plus the props of Base UI [`Tabs.Tab`](https://base-ui.com/react/components/tabs#tab)
  - `short`: What `shorten` may leave of the name: a shorter text, or an icon, which also stays beside the full name.
  - `iconColor`: The colour of a maker or a product, which the icon has while the tab is chosen. An `Icon` in the content of a tab takes it as its `color`.
  - `value: TabsTab.Value`, from Base UI: The value of the Tab.
  - `disabled?: boolean`, from Base UI: Whether the Tab is disabled.
- `TabsPanel`: `className?: string`; plus the props of Base UI [`Tabs.Panel`](https://base-ui.com/react/components/tabs#panel)
  - `value: TabsTab.Value`, from Base UI: The value of the TabPanel.

## Types

- `SegmentedSize`: `"large" | "regular" | "compact"`
- `SegmentWidths`: `"equal" | "own"`
- `SegmentShortening`: `"never" | "auto" | "others" | "all"`
- `SegmentShort`: `string | LucideIcon`
- `IconColor`: `Hex | readonly [Hex, Hex, ...Hex[]] | "theme"`

## Sample

```tsx
import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./tabs";

<Tabs defaultValue="digest" style={{ width: 420 }}>
  <TabsList label="Switch view" widths="own" shorten="auto">
    <TabsTab value="list" short={ListChecks}>
      Checklist
    </TabsTab>
    <TabsTab value="digest" short={FileText}>
      Key points
    </TabsTab>
    <TabsTab value="talk" short={MessageSquareText}>
      Transcript
    </TabsTab>
    <TabsTab value="memo" short={StickyNote}>
      Notes
    </TabsTab>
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
