# error-banner

What failed in this place, and the way on.

Not for: advice or a state (`notice`), an error of one field (`field`).

```sh
npx shadcn@latest add fang2hou/mochi/error-banner
```

Files: `error-banner.tsx`, `error-banner.css`. Comes with: `badge`, `part`, `ui-text`.

## Components

- `ErrorBanner`: `badge?: string`, `action?: ReactNode`; plus the props of `<div>` and `render`

## Sample

```tsx
import { ErrorBanner } from "./error-banner";

<ErrorBanner>The usage could not be loaded</ErrorBanner>;
```
