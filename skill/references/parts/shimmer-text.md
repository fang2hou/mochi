# shimmer-text

Short active-status text with a soft white shimmer sweep while work runs; customize color via `--shimmer-color`.

Not for: static callouts (`badge`, `notice`), or long-form body text.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz shimmer-text
```

Files: `shimmer-text.tsx`, `shimmer-text.css`. Comes with: `part`, `rest-unseen`.

## Components

- `ShimmerText`: `active?: boolean`; plus the props of `<span>` and `render`
  - `active`: Once it is over, the light fades where it is and the words stand as they are.

## Sample

```tsx
import { ShimmerText } from "./shimmer-text";

<ShimmerText>Thinking</ShimmerText>;
```
