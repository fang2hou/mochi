# text-morph

Animates in-place changes to short text, numbers, titles, or commands: shared characters stay in place, changed ones crossfade, and trailing content moves smoothly.

Not for: fixed-set labels needing constant width (`stable-width-text`), larger blocks (`content-transition`), streaming text, or live timers (`elapsed-time`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz text-morph
```

Files: `text-morph.tsx`, `text-morph.css`. Comes with: `letter-transition`, `part`.

## Components

- `TextMorph`: `text: string`, `sharedRef?: RefObject<SeenText | null>`, `inPlace?: boolean`; plus the props of `<span>` and `render`
  - `sharedRef`: One ref for all the places a text may move between, such as a row that turns into a button: its letters go on there.
  - `inPlace`: For a text in a room of its own that keeps its width: letters only go up and down, and none slides along the line.

## Types

- `SeenText`: `{ cut: boolean; passage: Passage; color: string; weight: string; left: number; top: number; scale: number; width: number; height: number }`

## Sample

```tsx
import { TextMorph } from "./text-morph";

<TextMorph text={replies[reply % replies.length] ?? ""} />;
```
