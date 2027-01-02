# progress

Task completion progress.

Not for: usage against a quota (`meter`), or indeterminate work (`spinner`).

```sh
npx @fang2hou/mochi@latest add progress
```

Files: `progress.tsx`, `progress.css`. Comes with: `bar`, `part`, `rest-unseen`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Progress](https://base-ui.com/react/components/progress).

## Components

- `Progress`: plus the props of Base UI [`Progress.Root`](https://base-ui.com/react/components/progress#root)
  - `className?: string`: Adds CSS classes to the root element.
  - `label?: string`: The accessible name describing the active progress when no `ProgressLabel` is rendered.
  - `tone?: ProgressTone`: The color of the bar: `success` and `accent` for positive progress, `warning` and `danger` for issues, or `ai` for an agent.
  - `fillRef?: RefCallback<HTMLElement> | undefined`: Receives the fill element so you can animate it directly with `translate`, as `useReadingBar` does. `value` is then used only for screen readers.
  - `value: number | null`, from Base UI: The current value.
  - `min?: number`, from Base UI: The minimum value.
  - `max?: number`, from Base UI: The maximum value.
- `ProgressLabel`: plus the props of Base UI [`Progress.Label`](https://base-ui.com/react/components/progress#label)
  - `className?: string`: Adds CSS classes to the root element.
- `ProgressValue`: plus the props of Base UI [`Progress.Value`](https://base-ui.com/react/components/progress#value)
  - `className?: string`: Adds CSS classes to the root element.

## Types

- `ProgressTone`: `"success" | "accent" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Progress } from "./progress";

<Progress value={40} label="Loading progress" style={{ width: 320 }} />;
```
