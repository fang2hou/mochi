# chart

Bars, lines, areas, a share of a whole (`PieChart`), a small `Sparkline` for a tile or a table row, and a bar per day for the state of a service (`StateStrip` in `state-strip`). `config` names each series in order, and the five series colors come from the theme, each with its own pattern or marker. Values, dates, the tooltip, the keyboard, and a text table for screen readers follow the page language; `loading` and `empty` keep the height.

Not for: one figure (`stat-tile`), one share of a limit (`meter`, `circular-progress`), or exact comparison of many values (`table`). For more than five series, group the smallest.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz chart
```

Files: `chart.tsx`, `chart.css`. Comes with: `chart-reading`, `chart-shape`, `content-transition`, `glide`, `part`, `presence`, `skeleton-shape`, `text-morph`, `time-zone`, `together`, `ui-text`, `use-joined-ref`, `use-time-zone`.

## Components

- `BarChart`
- `LineChart`
- `AreaChart`
- `PieChart`: `data: readonly ChartDatum[]`, `config?: ChartConfig`, `dataKey: string`, `nameKey: string`, `label?: string`, `size?: number`, `valueFormat?: ChartNumberFormat`, `totalLabel?: string`, `loading?: boolean`, `empty?: ReactNode`, `emptyLabel?: string`; plus the props of `<figure>`
  - `config`: Names and colours by the values of `nameKey`; without an entry the value itself is the name.
  - `size`: The side of the ring, in pixels.
  - `totalLabel`: Stands in the ring while no share is pointed at.
- `Sparkline`: `data: readonly (number | null)[]`, `form?: Form`, `label?: string`, `valueFormat?: ChartNumberFormat`; plus the props of `<span>`
  - `label`: What the figures are; the first, the last, the highest and the lowest are said after it.

## Types

- `ChartDatum`: `Readonly<Record<string, ChartValue>>`
- `ChartValue`: `string | number | Date | null | undefined`
- `ChartConfig`: `Readonly< Record<string, { readonly label: string; readonly color?: string }> >`
- `ChartNumberFormat`: `Intl.NumberFormatOptions | ((value: number) => string)`
- `Form`: `"bar" | "line" | "area"`

## Sample

```tsx
<BarChart
  label="Sales by month"
  data={[
    { month: new Date(2026, 0, 1), online: 120, shops: 160 },
    { month: new Date(2026, 1, 1), online: 142, shops: 158 },
  ]}
  xKey="month"
  xFormat={{ month: "short" }}
  config={{ online: { label: "Online" }, shops: { label: "Shops" } }}
/>
```
