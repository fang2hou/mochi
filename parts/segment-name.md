# segment-name

The full and the short form of a name in `tabs` and `segmented-control`.

```sh
npx @fang2hou/mochi@latest add segment-name
```

Files: `segment-name.tsx`. Comes with: `icon`, `segment-forms`, `segmented`. npm: `lucide-react@^1.91.0`.

## Components

- `SegmentName`
  - `name: string`: The full label, always announced by screen readers.
  - `short?: SegmentShort | undefined`: A compact representation: shorter text, or an icon that also appears beside the full label.
  - `iconColor?: IconColor | undefined`: A brand or product color applied to the icon while the item is selected.
  - `shorten?: SegmentShortening | undefined`: Controls which labels collapse to their short form until hovered: `auto` when space runs out, `others` for unselected items, or `all`.
  - `size?: SegmentedSize | undefined`: The size of the surrounding segments, used to scale the icon.

Also exports: `segmentIconSize`.

## Types

- `SegmentShort`: `string | LucideIcon`
- `IconColor`: `Hex | readonly [Hex, Hex, ...Hex[]] | "theme"`
- `SegmentShortening`: `"never" | "auto" | "others" | "all"`
- `SegmentedSize`: `"large" | "regular" | "compact"`
