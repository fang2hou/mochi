# error-banner

Section-level error message and next step.

Not for: informational callouts (`notice`), or field errors (`field`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/error-banner
```

Files: `error-banner.tsx`, `error-banner.css`. Comes with: `badge`, `part`, `ui-text`.

## Components

- `ErrorBanner`: `badge?: string`, `action?: ReactNode`; plus the props of `<div>` and `render`

## Sample

```tsx
import { ErrorBanner } from "./error-banner";

<ErrorBanner>Failed to load usage</ErrorBanner>;
```
