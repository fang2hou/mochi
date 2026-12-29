# text-morph

Animates in-place changes to short text, numbers, titles, or commands: shared characters stay put, changed ones crossfade, and trailing content moves smoothly. Pass `variants` to keep the width of the longest option so neighboring elements do not shift.

Not for: larger blocks (`content-transition`), streaming text, or live timers (`elapsed-time`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz text-morph
```

Files: `text-morph.tsx`, `text-morph.css`. Comes with: `letter-transition`, `part`.

## Components

- `TextMorph`: `text: string`, `sharedRef?: RefObject<SeenText | null>`, `inPlace?: boolean`, `variants?: readonly string[]`, `align?: "start" | "center" | "end"`; plus the props of `<span>` and `render`
  - `sharedRef`: One ref for all the places a text may move between, such as a row that turns into a button: its letters go on there.
  - `inPlace`: For a text in a room of its own that keeps its width: letters only go up and down, and none slides along the line.
  - `variants`: All the texts that may stand here. The widest of them sets the width, so nothing beside it moves.
  - `align`: Where a shorter text stands in that room.

## Types

- `SeenText`: `{ cut: boolean; passage: Passage; color: string; weight: string; left: number; top: number; scale: number; width: number; height: number }`

## Sample

```tsx
import { TextMorph } from "./text-morph";

<TextMorph text={replies[reply % replies.length] ?? ""} />;
```
