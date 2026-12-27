# lazy-module

Loads a heavy component on hover or idle without a flash.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/lazy-module
```

Files: `lazy-module.ts`. Comes with: `error-reports`.

Also exports: `lazyModule<T>(load: () => Promise<T>): LazyModule<T>`, `useLazyModule<T>(code: LazyModule<T>): T | undefined`.
