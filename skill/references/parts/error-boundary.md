# error-boundary

A border around a part of a screen: an error in it leaves the rest working.

```sh
npx shadcn@latest add fang2hou/mochi/error-boundary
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
