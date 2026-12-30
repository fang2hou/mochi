# error-boundary

Catches React rendering errors in a section and shows a fallback without replacing the rest of the page.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz error-boundary
```

Files: `error-boundary.tsx`. Comes with: `button`, `card`, `error-reports`, `notice`, `page`, `toast`, `ui-text`.

## Components

- `ErrorBoundary`

## Sample

```tsx
import { ErrorBoundary } from "./error-boundary";

<ErrorBoundary
  id="usage"
  name="Usage"
  frame="bar"
  onRetry={() => setBroken(false)}
>
  {() => <Usage broken={broken} />}
</ErrorBoundary>;
```
