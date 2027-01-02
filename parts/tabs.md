# tabs

Switches between related content panels. Panels never drive container width; in a shrink-to-fit parent, the tab list or explicit `width` sets it.

Not for: choosing a value (`segmented-control`), or navigating between pages (links).

```sh
npx @fang2hou/mochi@latest add tabs
```

Files: `tabs.tsx`, `tabs.css`. Comes with: `content-transition`, `content-transition-layers`, `icon`, `option-list`, `part`, `segment-forms`, `segment-layout`, `segment-name`, `segmented`, `selection-indicator`, `use-sideways-wheel`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Tabs](https://base-ui.com/react/components/tabs).

## Components

- `Tabs`: plus the props of Base UI [`Tabs.Root`](https://base-ui.com/react/components/tabs#root)
  - `value?: Value`: The controlled input value. Update it in `onValueChange`.
  - `defaultValue?: Value`: The initial input value, when uncontrolled.
  - `onValueChange?: (value: Value) => void`: Called with the next value whenever the selection changes.
  - `className?: string`: Adds CSS classes to the root element.
- `TabsList`: plus the props of Base UI [`Tabs.List`](https://base-ui.com/react/components/tabs#list)
  - `label: string`: The accessible name describing the tab group.
  - `size?: SegmentedSize`: Use `regular` in most layouts, `large` for top-level page navigation, or `compact` in toolbars and panels.
  - `fill?: boolean`: Expands the tab list to fill the available width rather than sizing to its labels.
  - `widths?: SegmentWidths`: Column sizing mode: `equal` matches every item to the widest one, while `own` sizes each item to its label. Use `own` when label lengths vary widely.
  - `shorten?: SegmentShortening`: Controls which labels collapse to their short form until hovered: `auto` when space runs out, `others` for unselected items, or `all`.
  - `thumbGroup?: string`: A shared identifier across tab lists, such as across views, allowing the active background to animate between them.
  - `wheelSideways?: boolean`: Maps vertical mouse wheel movement to horizontal scrolling.
  - `className?: string`: Adds CSS classes to the root element.
- `TabsTab`: plus the props of Base UI [`Tabs.Tab`](https://base-ui.com/react/components/tabs#tab)
  - `className?: string`: Adds CSS classes to the root element.
  - `short?: SegmentShort`: The compact form used by `shorten`: shorter text, or an icon that also appears beside the full label.
  - `iconColor?: IconColor`: A brand or product color applied to the icon while the tab is selected.
  - `children?: string`: The tab label.
  - `value: TabsTab.Value`, from Base UI: The value of the Tab.
  - `disabled?: boolean`, from Base UI: Whether the Tab is disabled.
- `TabsPanel`: plus the props of Base UI [`Tabs.Panel`](https://base-ui.com/react/components/tabs#panel)
  - `className?: string`: Adds CSS classes to the root element.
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
