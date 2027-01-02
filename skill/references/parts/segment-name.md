# segment-name

The full and the short form of a name in `tabs` and `segmented-control`.

```sh
npx @fang2hou/mochi@latest add segment-name
```

Files: `segment-name.tsx`. Comes with: `icon`, `segment-forms`, `segmented`. npm: `lucide-react@^1.91.0`.

## Components

- `SegmentName`
  - `name: string`: The full name, which a screen reader always reads.
  - `short?: SegmentShort | undefined`: The short form: a shorter text, or an icon, which also stays beside the full name.
  - `iconColor?: IconColor | undefined`: The colour of a maker or a product, which the icon has while the item is chosen.
  - `shorten?: SegmentShortening | undefined`: Which names are shortened until they are pointed at: `auto` once there is no room, `others` all but the chosen one, or `all`.
  - `size?: SegmentedSize | undefined`: The size of the segments around it, which the icon follows.

Also exports: `segmentIconSize`.

## Types

- `SegmentShort`: `string | LucideIcon`
- `IconColor`: `Hex | readonly [Hex, Hex, ...Hex[]] | "theme"`
- `SegmentShortening`: `"never" | "auto" | "others" | "all"`
- `SegmentedSize`: `"large" | "regular" | "compact"`
