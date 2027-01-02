# content-transition

Crossfades views in place and animates height changes. A `skeleton` appears only after a delay and stays visible for a minimum duration.

Not for: tab panels (`tabs` includes it), single words, numbers, or commands (`text-morph`), or streaming text.

```sh
npx @fang2hou/mochi@latest add content-transition
```

Files: `content-transition.tsx`, `content-transition.css`. Comes with: `content-transition-layers`, `part`, `use-joined-ref`.

## Components

- `ContentTransition`: plus the props of `<div>`
  - `value: string | number | boolean`: Names the content. Another value exchanges it; under the same one it changes without a transition.
  - `children?: ReactNode`: The content that is shown for this `value`.
  - `loading?: boolean`: Says that the content is on its way: the old one stays for a moment, then the skeleton comes.
  - `skeleton?: ReactNode`: What stands there while it is `loading`, in the shape of the content.
  - `animateHeight?: boolean`: Lets the height glide to that of the new content. Turn it off where the box around it takes care of its height.

Also exports: `layerClass`.

## Sample

```tsx
import { ContentTransition } from "./content-transition";
import { DescriptionList } from "./metadata";

<ContentTransition value={plan}>
  <DescriptionList items={plans[plan].facts} />
</ContentTransition>;
```
