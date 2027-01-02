# shimmer-text

Short active-status text with a soft white shimmer sweep while work runs; customize color via `--shimmer-color`.

Not for: static callouts (`badge`, `notice`), or long-form body text.

```sh
npx @fang2hou/mochi@latest add shimmer-text
```

Files: `shimmer-text.tsx`, `shimmer-text.css`. Comes with: `part`, `rest-unseen`.

## Components

- `ShimmerText`: plus the props of `<span>` and `render`
  - `active?: boolean`: Lets the light pass over the words. Once it is off, the light fades where it is.

## Sample

```tsx
import { ShimmerText } from "./shimmer-text";

<ShimmerText>Thinking</ShimmerText>;
```
