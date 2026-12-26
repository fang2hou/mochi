# progress

How far a piece of work is.

Not for: a share of a limit (`meter`), work without a known end (`spinner`).

```sh
npx shadcn@latest add fang2hou/mochi/progress
```

Files: `progress.tsx`, `progress.css`. Comes with: `part`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Progress`: `className?: string`, `label?: string`, `tone?: ProgressTone`; plus the props of Base UI `Progress.Root`
- `ProgressLabel`: `className?: string`; plus the props of Base UI `Progress.Label`
- `ProgressValue`: `className?: string`; plus the props of Base UI `Progress.Value`

## Types

- `ProgressTone`: `"success" | "accent" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Progress } from "./progress";

<Progress value={40} label="Loading progress" style={{ width: 320 }} />;
```
