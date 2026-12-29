# chip

An attribute, topic, or tag alongside others. `onRemove` adds a button that takes it off, such as an active filter.

Not for: status (`badge`) or filter buttons (`toggle`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz chip
```

Files: `chip.tsx`, `chip.css`. Comes with: `chip-remove`, `part`.

## Components

- `Chip`: `tone?: ChipTone`, `leading?: ReactNode`, `trailing?: ReactNode`, `onRemove?: () => void`, `removeLabel?: string`; plus the props of `<span>` and `render`
  - `onRemove`: Puts a button at its end that takes it off, such as a filter.

## Types

- `ChipTone`: `"neutral" | "quiet" | "accent" | "danger" | "warning" | "success" | "ai" | "white"`

## Sample

```tsx
import { Chip } from "./chip";

<Chip>Before the meeting</Chip>;
```
