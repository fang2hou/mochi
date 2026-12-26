# use-scale-correction

Corners that keep their radius while Motion stretches a box. Give it to a ground without text and lay the text over it, or the letters are stretched too. The box is never lower than twice its radius.

```sh
npx shadcn@latest add fang2hou/mochi/use-scale-correction
```

Files: `use-scale-correction.ts`.

Also exports: `useScaleCorrection<T extends Element>( forwarded?: Ref<T>, ): { readonly ref: RefCallback<T>; readonly style: Corners | undefined }`.
