# progress

Task completion progress.

Not for: usage against a quota (`meter`), or indeterminate work (`spinner`).

```sh
npx @fang2hou/mochi@latest add progress
```

Files: `progress.tsx`, `progress.css`. Comes with: `bar`, `part`, `rest-unseen`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Progress](https://base-ui.com/react/components/progress).

## Components

- `Progress`: `className?: string`, `label?: string`, `tone?: ProgressTone`, `fillRef?: RefCallback<HTMLElement> | undefined`; plus the props of Base UI [`Progress.Root`](https://base-ui.com/react/components/progress#root)
  - `fillRef`: Moves the fill itself, by `translate`, as `useReadingBar` does. The value is then only read out.
  - `value: number | null`, from Base UI: The current value.
  - `min?: number`, from Base UI: The minimum value.
  - `max?: number`, from Base UI: The maximum value.
- `ProgressLabel`: `className?: string`; plus the props of Base UI [`Progress.Label`](https://base-ui.com/react/components/progress#label)
- `ProgressValue`: `className?: string`; plus the props of Base UI [`Progress.Value`](https://base-ui.com/react/components/progress#value)

## Types

- `ProgressTone`: `"success" | "accent" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Progress } from "./progress";

<Progress value={40} label="Loading progress" style={{ width: 320 }} />;
```
