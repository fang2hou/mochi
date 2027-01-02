# chip

An attribute, topic, or tag alongside others. `onRemove` adds a button that takes it off, such as an active filter.

Not for: status (`badge`) or filter buttons (`toggle`).

```sh
npx @fang2hou/mochi@latest add chip
```

Files: `chip.tsx`, `chip.css`. Comes with: `chip-remove`, `part`.

## Components

- `Chip`: plus the props of `<span>` and `render`
  - `tone?: ChipTone`: Color theme: `danger`, `warning`, or `success` for statuses, `accent` for active selections, `ai` for agents, and `quiet` for subtle tags.
  - `leading?: ReactNode`: Content before the label, such as an icon or `Avatar`.
  - `trailing?: ReactNode`: Content after the label, such as a count.
  - `onRemove?: () => void`: Called when the trailing remove button is pressed, such as clearing a filter. Omit it to hide the button.
  - `removeLabel?: string`: Overrides the default label of the remove button.

## Types

- `ChipTone`: `"neutral" | "quiet" | "accent" | "danger" | "warning" | "success" | "ai" | "white"`

## Sample

```tsx
import { Chip } from "./chip";

<Chip>Before the meeting</Chip>;
```
