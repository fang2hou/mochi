# meter

Share of a fixed limit, like storage or quota.

Not for: progress (`progress`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz meter
```

Files: `meter.tsx`, `meter.css`. Comes with: `bar`, `part`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Meter`: `className?: string`, `label?: string`, `tone?: MeterTone`; plus the props of Base UI `Meter.Root`
- `MeterLabel`: `className?: string`; plus the props of Base UI `Meter.Label`
- `MeterValue`: `className?: string`; plus the props of Base UI `Meter.Value`

## Types

- `MeterTone`: `"accent" | "success" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Meter } from "./meter";

<Meter value={60} label="Usage" style={{ width: 320 }} />;
```
