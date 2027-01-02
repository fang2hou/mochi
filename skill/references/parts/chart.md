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
  - `data: readonly ChartDatum[]`: Slice records, each containing the properties named by `dataKey` and `nameKey`.
  - `config?: ChartConfig`: Display labels and colors mapped by `nameKey` value. Defaults to using the raw `nameKey` value as the label.
  - `dataKey: string`: Property key reading each slice's numeric value from `data`.
  - `nameKey: string`: Property key reading each slice's category identifier from `data`.
  - `label?: string`: Accessible summary of what the chart displays. Read by screen readers.
  - `size?: number`: Outer diameter of the donut ring, in pixels.
  - `valueFormat?: ChartNumberFormat`: Formats numeric values using `Intl.NumberFormat` options (such as currency) or a custom formatter function.
  - `totalLabel?: string`: Overrides the default text for the center label shown above the total when no slice is hovered.
  - `loading?: boolean`: Shows a ring skeleton while data is loading.
  - `empty?: ReactNode`: Fallback content rendered when `data` is empty, such as an `EmptyState`.
  - `emptyLabel?: string`: Overrides the default text for the empty data message.
- `Sparkline`: plus the props of `<span>`
  - `data: readonly (number | null)[]`: Ordered values from oldest to newest; `null` renders a break in the series.
  - `form?: Form`: Visual style: `line` for trends, `area` to emphasize volume, or `bar` for discrete values.
  - `label?: string`: Accessible name for the metric; screen readers announce it followed by the first, last, min, and max values.
  - `valueFormat?: ChartNumberFormat`: Formats screen-reader numeric values using `Intl.NumberFormat` options or a custom function.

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
