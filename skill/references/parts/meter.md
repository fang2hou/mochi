# meter

Share of a fixed limit, like storage or quota.

Not for: progress (`progress`).

```sh
npx @fang2hou/mochi@latest add meter
```

Files: `meter.tsx`, `meter.css`. Comes with: `bar`, `part`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Meter](https://base-ui.com/react/components/meter).

## Components

- `Meter`: plus the props of Base UI [`Meter.Root`](https://base-ui.com/react/components/meter#root)
  - `className?: string`: Adds classes to its outermost element.
  - `label?: string`: What is measured, for a screen reader, where no `MeterLabel` says it.
  - `tone?: MeterTone`: What the value means: `success` is good, `warning` is near the limit, `danger` is over it, `ai` is for an agent.
  - `value: number`, from Base UI: The current value.
  - `min?: number`, from Base UI
  - `max?: number`, from Base UI
- `MeterLabel`: plus the props of Base UI [`Meter.Label`](https://base-ui.com/react/components/meter#label)
  - `className?: string`: Adds classes to its outermost element.
- `MeterValue`: plus the props of Base UI [`Meter.Value`](https://base-ui.com/react/components/meter#value)
  - `className?: string`: Adds classes to its outermost element.

## Types

- `MeterTone`: `"accent" | "success" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Meter } from "./meter";

<Meter value={60} label="Usage" style={{ width: 320 }} />;
```
