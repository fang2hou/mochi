# chip

An attribute, topic, or tag alongside others.

Not for: status (`badge`) or filter buttons (`toggle`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/chip
```

Files: `chip.tsx`, `chip.css`. Comes with: `part`.

## Components

- `Chip`: `tone?: ChipTone`, `leading?: ReactNode`, `trailing?: ReactNode`; plus the props of `<span>` and `render`

## Types

- `ChipTone`: `"neutral" | "quiet" | "accent" | "danger" | "warning" | "success" | "ai" | "white"`

## Sample

```tsx
import { Chip } from "./chip";

<Chip>Before the meeting</Chip>;
```
