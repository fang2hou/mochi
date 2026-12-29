# segment-name

The full and the short form of a name in `tabs` and `segmented-control`.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz segment-name
```

Files: `segment-name.tsx`. Comes with: `icon`, `segment-forms`, `segmented`. npm: `lucide-react@^1.91.0`.

## Components

- `SegmentName`: `name: string`, `short?: SegmentShort | undefined`, `iconColor?: IconColor | undefined`, `shorten?: SegmentShortening | undefined`, `size?: SegmentedSize | undefined`

Also exports: `segmentIconSize`.

## Types

- `SegmentShort`: `string | LucideIcon`
- `IconColor`: `Hex | readonly [Hex, Hex, ...Hex[]] | "theme"`
- `SegmentShortening`: `"never" | "auto" | "others" | "all"`
- `SegmentedSize`: `"large" | "regular" | "compact"`
