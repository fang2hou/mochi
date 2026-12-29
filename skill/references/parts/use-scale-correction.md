# use-scale-correction

Preserves corner radius while Motion scales a box. Apply to a text-free surface and layer text above so characters aren’t stretched. Keep the box at least twice its radius high.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz use-scale-correction
```

Files: `use-scale-correction.ts`.

Also exports: `useScaleCorrection<T extends Element>( forwarded?: Ref<T>, ): { readonly ref: RefCallback<T>; readonly style: Corners | undefined }`.
