# lazy-module

A heavy part loaded on hover or in idle time, without a flash.

```sh
npx shadcn@latest add fang2hou/mochi/lazy-module
```

Files: `lazy-module.ts`. Comes with: `error-reports`.

Also exports: `lazyModule<T>(load: () => Promise<T>): LazyModule<T>`, `useLazyModule<T>(code: LazyModule<T>): T | undefined`.
