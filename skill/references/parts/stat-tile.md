# stat-tile

A labeled metric; one in a group can be marked primary. `change` takes a `StatChange` against an earlier figure; `null` keeps its line while it loads.

Not for: numbers inside a sentence or row.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz stat-tile
```

Files: `stat-tile.tsx`, `stat-tile.css`. Comes with: `part`, `skeleton`, `surface`.

## Components

- `StatGroup`: plus the props of `<dl>`
- `StatTile`: `label: ReactNode`, `value: ReactNode`, `unit?: ReactNode`, `note?: ReactNode`, `change?: ReactNode`, `primary?: boolean`, `wrap?: boolean`; plus the props of `<div>` and `render`
  - `value`: undefined while it loads.
  - `change`: A `StatChange`; null keeps its line while it loads.
  - `primary`: The figure the group is about.
  - `wrap`: For a value of words or of two amounts, which may break its line.

## Sample

```tsx
import { StatGroup, StatTile } from "./stat-tile";

<StatGroup>
  <StatTile label="Documents" value="128" unit="created" />
  <StatTile label="Active time" value="46.5" unit="hours" />
</StatGroup>;
```
