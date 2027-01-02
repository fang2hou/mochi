# content-transition

Crossfades views in place and animates height changes. A `skeleton` appears only after a delay and stays visible for a minimum duration.

Not for: tab panels (`tabs` includes it), single words, numbers, or commands (`text-morph`), or streaming text.

```sh
npx @fang2hou/mochi@latest add content-transition
```

Files: `content-transition.tsx`, `content-transition.css`. Comes with: `content-transition-layers`, `part`, `use-joined-ref`.

## Components

- `ContentTransition`: plus the props of `<div>`
  - `value: string | number | boolean`: Key identifying the current view; changing it triggers a transition, while updates under the same key render immediately.
  - `children?: ReactNode`: Content rendered for the active `value`.
  - `loading?: boolean`: Indicates incoming content is loading, briefly holding previous content before fading to the skeleton.
  - `skeleton?: ReactNode`: Placeholder layout matching the content shape, displayed while `loading` is `true`.
  - `animateHeight?: boolean`: Animates container height smoothly to match incoming content. Set to `false` when an outer container manages height.

Also exports: `layerClass`.

## Sample

```tsx
import { ContentTransition } from "./content-transition";
import { DescriptionList } from "./metadata";

<ContentTransition value={plan}>
  <DescriptionList items={plans[plan].facts} />
</ContentTransition>;
```
