# meter

Share of a fixed limit, like storage or quota.

Not for: progress (`progress`).

```sh
npx @fang2hou/mochi@latest add meter
```

Files: `meter.tsx`, `meter.css`. Comes with: `bar`, `part`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Meter](https://base-ui.com/react/components/meter).

## Components

- `Meter`: plus the props of Base UI [`Meter.Root`](https://base-ui.com/react/components/meter#root)
  - `className?: string`: Adds CSS classes to the root element.
  - `label?: string`: The accessible name describing what is measured when no `MeterLabel` is used.
  - `tone?: MeterTone`: Semantic color: `success` when healthy, `warning` near capacity, `danger` over limit, or `ai` for agent usage.
  - `value: number`, from Base UI: The current value.
  - `min?: number`, from Base UI
  - `max?: number`, from Base UI
- `MeterLabel`: plus the props of Base UI [`Meter.Label`](https://base-ui.com/react/components/meter#label)
  - `className?: string`: Adds CSS classes to the root element.
- `MeterValue`: plus the props of Base UI [`Meter.Value`](https://base-ui.com/react/components/meter#value)
  - `className?: string`: Adds CSS classes to the root element.

## Types

- `MeterTone`: `"accent" | "success" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Meter } from "./meter";

<Meter value={60} label="Usage" style={{ width: 320 }} />;
```
