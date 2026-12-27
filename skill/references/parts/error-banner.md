# error-banner

Section-level error message and next step: a strong `Notice` in the danger tone.

Not for: informational callouts (`notice`), or field errors (`field`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/error-banner
```

Files: `error-banner.tsx`. Comes with: `notice`.

## Components

- `ErrorBanner`: `title?: ReactNode`, `children?: ReactNode`, `action?: ReactNode`, `title?: ReactNode`, `flush?: boolean`; plus the props of `<div>` and `render`
  - `title`: What failed, where `children` say more about it.
  - `children`: What failed, in one short sentence, or what to do about it below a `title`.
  - `title`: A text of more than a line or two should have one.
  - `flush`: From edge to edge of what it stands in, such as a bar over a page: no corners, and only a line below.

## Sample

```tsx
import { ErrorBanner } from "./error-banner";

<ErrorBanner>Failed to load usage</ErrorBanner>;
```
