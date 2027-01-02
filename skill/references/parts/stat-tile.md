# stat-tile

A labeled metric; one in a group can be marked primary. `change` takes a `StatChange` against an earlier figure; `null` keeps its line while it loads.

Not for: numbers inside a sentence or row.

```sh
npx @fang2hou/mochi@latest add stat-tile
```

Files: `stat-tile.tsx`, `stat-tile.css`. Comes with: `part`, `skeleton`, `surface`.

## Components

- `StatGroup`: plus the props of `<dl>`
- `StatTile`: plus the props of `<div>` and `render`
  - `label: ReactNode`: What the figure is.
  - `value: ReactNode`: The figure. `undefined` shows a skeleton while it loads.
  - `unit?: ReactNode`: After the figure and smaller, such as `%` or “hours”.
  - `note?: ReactNode`: A quiet line below the figure.
  - `change?: ReactNode`: A `StatChange` below the figure. `null` keeps its line free while it loads.
  - `primary?: boolean`: Stresses the figure the group is about, by a ground.
  - `wrap?: boolean`: Lets the value break its line, for words or two amounts.

## Sample

```tsx
import { StatGroup, StatTile } from "./stat-tile";

<StatGroup>
  <StatTile label="Documents" value="128" unit="created" />
  <StatTile label="Active time" value="46.5" unit="hours" />
</StatGroup>;
```
