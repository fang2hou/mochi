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
  - `label: ReactNode`: The metric name.
  - `value: ReactNode`: The metric figure, or `undefined` to show a loading skeleton.
  - `unit?: ReactNode`: A smaller unit shown after the figure, such as `%` or “hours”.
  - `note?: ReactNode`: Secondary text shown below the figure.
  - `change?: ReactNode`: A `StatChange` element below the figure, or `null` to reserve its row height while loading.
  - `primary?: boolean`: Highlights the primary metric in a group with a subtle background.
  - `wrap?: boolean`: Allows the value to wrap across lines. Use it for text values or paired amounts.

## Sample

```tsx
import { StatGroup, StatTile } from "./stat-tile";

<StatGroup>
  <StatTile label="Documents" value="128" unit="created" />
  <StatTile label="Active time" value="46.5" unit="hours" />
</StatGroup>;
```
