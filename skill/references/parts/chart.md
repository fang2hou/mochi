# chart

Bars, lines, areas, a share of a whole (`PieChart`), a small `Sparkline` for a tile or a table row, and a bar per day for the state of a service (`StateStrip` in `state-strip`). `config` names each series in order, and the five series colors come from the theme, each with its own pattern or marker. Values, dates, the tooltip, the keyboard, and a text table for screen readers follow the page language; `loading` and `empty` keep the height.

Not for: one figure (`stat-tile`), one share of a limit (`meter`, `circular-progress`), or exact comparison of many values (`table`). For more than five series, group the smallest.

```sh
npx @fang2hou/mochi@latest add chart
```

Files: `chart.tsx`, `chart.css`. Comes with: `chart-reading`, `chart-shape`, `content-transition`, `glide`, `part`, `presence`, `skeleton-shape`, `text-morph`, `time-zone`, `together`, `ui-text`, `use-joined-ref`, `use-time-zone`.

## Components

- `BarChart`
- `LineChart`
- `AreaChart`
- `PieChart`: plus the props of `<figure>`
  - `data: readonly ChartDatum[]`: The shares, one object each, with the keys named in `dataKey` and `nameKey`.
  - `config?: ChartConfig`: Names and colours by the values of `nameKey`. Without an entry the value itself is the name.
  - `dataKey: string`: The key of the amount in each object of `data`.
  - `nameKey: string`: The key of the name in each object of `data`.
  - `label?: string`: What the chart shows, for a screen reader.
  - `size?: number`: The width of the ring, in pixels.
  - `valueFormat?: ChartNumberFormat`: How the amounts are written: options of `Intl.NumberFormat`, such as a currency, or a function.
  - `totalLabel?: string`: Your own words in the middle of the ring, over the sum, while no share is pointed at.
  - `loading?: boolean`: Shows a skeleton of the ring while the data is on its way.
  - `empty?: ReactNode`: What stands in place of the ring when there is no data, such as an `EmptyState`.
  - `emptyLabel?: string`: Your own words for the sentence that there is no data.
- `Sparkline`: plus the props of `<span>`
  - `data: readonly (number | null)[]`: The values from the oldest to the latest; `null` leaves a gap.
  - `form?: Form`: `line` for a course over time, `area` to stress the amount, `bar` for single amounts.
  - `label?: string`: What the figures are, for a screen reader. The first, the last, the highest and the lowest are said after it.
  - `valueFormat?: ChartNumberFormat`: How the figures read out are written: options of `Intl.NumberFormat` or a function.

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
