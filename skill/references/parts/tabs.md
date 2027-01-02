# tabs

Switches between related content panels. Panels never drive container width; in a shrink-to-fit parent, the tab list or explicit `width` sets it.

Not for: choosing a value (`segmented-control`), or navigating between pages (links).

```sh
npx @fang2hou/mochi@latest add tabs
```

Files: `tabs.tsx`, `tabs.css`. Comes with: `content-transition`, `content-transition-layers`, `icon`, `option-list`, `part`, `segment-forms`, `segment-layout`, `segment-name`, `segmented`, `selection-indicator`, `use-sideways-wheel`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Tabs](https://base-ui.com/react/components/tabs).

## Components

- `Tabs`: plus the props of Base UI [`Tabs.Root`](https://base-ui.com/react/components/tabs#root)
  - `value?: Value`: The value, where the app keeps it. Change it in `onValueChange`.
  - `defaultValue?: Value`: The value it begins with; from then on it keeps it itself.
  - `onValueChange?: (value: Value) => void`: Called with the new value whenever it changes.
  - `className?: string`: Adds classes to its outermost element.
- `TabsList`: plus the props of Base UI [`Tabs.List`](https://base-ui.com/react/components/tabs#list)
  - `label: string`: What the tabs are about, for a screen reader.
  - `size?: SegmentedSize`: `regular` in most places, `large` for a choice that leads a page, `compact` for bars and panels.
  - `fill?: boolean`: Takes the whole width instead of what the names need.
  - `widths?: SegmentWidths`: `equal` makes all items as wide as the widest, `own` each as wide as its name, for names of clearly unequal length.
  - `shorten?: SegmentShortening`: Which names are shortened until they are pointed at: `auto` once there is no room, `others` all but the chosen one, or `all`.
  - `thumbGroup?: string`: A name that several lists share, such as on different screens, so that the ground glides from one to the other.
  - `wheelSideways?: boolean`: Lets an ordinary wheel, which only goes up and down, move it sideways too.
  - `className?: string`: Adds classes to its outermost element.
- `TabsTab`: plus the props of Base UI [`Tabs.Tab`](https://base-ui.com/react/components/tabs#tab)
  - `className?: string`: Adds classes to its outermost element.
  - `short?: SegmentShort`: What `shorten` leaves of the name: a shorter text, or an icon, which also stays beside the full name.
  - `iconColor?: IconColor`: The colour of a maker or a product, which the icon has while the tab is chosen.
  - `children?: string`: The name of the tab.
  - `value: TabsTab.Value`, from Base UI: The value of the Tab.
  - `disabled?: boolean`, from Base UI: Whether the Tab is disabled.
- `TabsPanel`: plus the props of Base UI [`Tabs.Panel`](https://base-ui.com/react/components/tabs#panel)
  - `className?: string`: Adds classes to its outermost element.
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
