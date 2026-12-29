# error-boundary

Isolates a UI section so runtime errors leave the rest of the page working.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz error-boundary
```

Files: `error-boundary.tsx`. Comes with: `button`, `card`, `error-banner`, `error-reports`, `page`, `toast`, `ui-text`.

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
