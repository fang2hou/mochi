# lazy-module

Loads a heavy component on hover or idle without a flash.

```sh
npx @fang2hou/mochi@latest add lazy-module
```

Files: `lazy-module.ts`. Comes with: `error-reports`.

Also exports: `lazyModule<T>(load: () => Promise<T>): LazyModule<T>`, `useLazyModule<T>(code: LazyModule<T>): T | undefined`.
