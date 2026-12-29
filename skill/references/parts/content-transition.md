# content-transition

Swaps content in place: crossfades views, animates height, and shows `skeleton` with smart delay and minimum duration.

Not for: tab panels (`tabs` includes it), single words, numbers, or commands (`text-morph`), fixed-set labels (`stable-width-text`), or streaming text.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz content-transition
```

Files: `content-transition.tsx`, `content-transition.css`. Comes with: `content-transition-layers`, `part`, `use-joined-ref`.

## Components

- `ContentTransition`: `value: string | number | boolean`, `children?: ReactNode`, `loading?: boolean`, `skeleton?: ReactNode`, `animateHeight?: boolean`; plus the props of `<div>`
  - `value`: Names the content. Another value exchanges it; under the same one it changes as ever.
  - `loading`: The content is on its way: the old one stays for a moment, then the skeleton comes.
  - `animateHeight`: Off where the box around it takes care of its own height.

Also exports: `layerClass`.

## Sample

```tsx
import { ContentTransition } from "./content-transition";
import { DescriptionList } from "./metadata";

<ContentTransition value={plan}>
  <DescriptionList items={plans[plan].facts} />
</ContentTransition>;
```
