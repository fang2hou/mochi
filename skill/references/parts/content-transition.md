# content-transition

Content that is exchanged in one place: it fades over, the room glides to the new height, and what takes time shows its `skeleton`, neither too early nor too briefly.

Not for: panels under tabs (`tabs`; they have it), a word, a figure or a command (`text-morph`), a label among a known few (`stable-width-text`), text that is being written.

```sh
npx shadcn@latest add fang2hou/mochi/content-transition
```

Files: `content-transition.tsx`, `content-transition.css`. Comes with: `content-transition-layers`, `part`.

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
