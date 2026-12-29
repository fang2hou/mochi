# progress

Task completion progress.

Not for: usage against a quota (`meter`), or indeterminate work (`spinner`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz progress
```

Files: `progress.tsx`, `progress.css`. Comes with: `bar`, `part`, `rest-unseen`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Progress`: `className?: string`, `label?: string`, `tone?: ProgressTone`, `fillRef?: RefCallback<HTMLElement> | undefined`; plus the props of Base UI `Progress.Root`
  - `fillRef`: Moves the fill itself, by `translate`, as `useReadingBar` does. The value is then only read out.
- `ProgressLabel`: `className?: string`; plus the props of Base UI `Progress.Label`
- `ProgressValue`: `className?: string`; plus the props of Base UI `Progress.Value`

## Types

- `ProgressTone`: `"success" | "accent" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Progress } from "./progress";

<Progress value={40} label="Loading progress" style={{ width: 320 }} />;
```
