# lazy-module

Loads a heavy component on hover or idle without a flash.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz lazy-module
```

Files: `lazy-module.ts`. Comes with: `error-reports`.

Also exports: `lazyModule<T>(load: () => Promise<T>): LazyModule<T>`, `useLazyModule<T>(code: LazyModule<T>): T | undefined`.
