# progress

Task completion progress.

Not for: usage against a quota (`meter`), or indeterminate work (`spinner`).

```sh
npx @fang2hou/mochi@latest add progress
```

Files: `progress.tsx`, `progress.css`. Comes with: `bar`, `part`, `rest-unseen`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Progress](https://base-ui.com/react/components/progress).

## Components

- `Progress`: plus the props of Base UI [`Progress.Root`](https://base-ui.com/react/components/progress#root)
  - `className?: string`: Adds classes to its outermost element.
  - `label?: string`: What is going on, for a screen reader, where no `ProgressLabel` says it.
  - `tone?: ProgressTone`: The colour of the bar: `success` and `accent` for what goes well, `warning` and `danger` for what does not, `ai` for an agent.
  - `fillRef?: RefCallback<HTMLElement> | undefined`: Gets the filled part, to move it yourself by `translate`, as `useReadingBar` does. `value` is then only read out.
  - `value: number | null`, from Base UI: The current value.
  - `min?: number`, from Base UI: The minimum value.
  - `max?: number`, from Base UI: The maximum value.
- `ProgressLabel`: plus the props of Base UI [`Progress.Label`](https://base-ui.com/react/components/progress#label)
  - `className?: string`: Adds classes to its outermost element.
- `ProgressValue`: plus the props of Base UI [`Progress.Value`](https://base-ui.com/react/components/progress#value)
  - `className?: string`: Adds classes to its outermost element.

## Types

- `ProgressTone`: `"success" | "accent" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Progress } from "./progress";

<Progress value={40} label="Loading progress" style={{ width: 320 }} />;
```
