# chip

An attribute, topic, or tag alongside others. `onRemove` adds a button that takes it off, such as an active filter.

Not for: status (`badge`) or filter buttons (`toggle`).

```sh
npx @fang2hou/mochi@latest add chip
```

Files: `chip.tsx`, `chip.css`. Comes with: `chip-remove`, `part`.

## Components

- `Chip`: plus the props of `<span>` and `render`
  - `tone?: ChipTone`: The colour: `danger`, `warning` and `success` for states, `accent` for what is chosen, `ai` for an agent, `quiet` for less.
  - `leading?: ReactNode`: Before the text, such as an icon or an `Avatar`.
  - `trailing?: ReactNode`: After the text, such as a count.
  - `onRemove?: () => void`: Called by a button at its end that takes it off, such as a filter. Without it there is no button.
  - `removeLabel?: string`: Your own words for the button that takes it off.

## Types

- `ChipTone`: `"neutral" | "quiet" | "accent" | "danger" | "warning" | "success" | "ai" | "white"`

## Sample

```tsx
import { Chip } from "./chip";

<Chip>Before the meeting</Chip>;
```
