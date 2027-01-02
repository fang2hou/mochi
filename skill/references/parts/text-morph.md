# text-morph

Animates in-place changes to short text, numbers, titles, or commands: shared characters stay put, changed ones crossfade, and trailing content moves smoothly. Pass `variants` to keep the width of the longest option so neighboring elements do not shift.

Not for: larger blocks (`content-transition`), streaming text, or live timers (`elapsed-time`).

```sh
npx @fang2hou/mochi@latest add text-morph
```

Files: `text-morph.tsx`, `text-morph.css`. Comes with: `letter-transition`, `part`.

## Components

- `TextMorph`: plus the props of `<span>` and `render`
  - `text: string`: The text that is shown. When it changes, the letters both have stay and the others pass each other.
  - `sharedRef?: RefObject<SeenText | null>`: One ref for all places a text may move between, such as a row that turns into a button: its letters go on there.
  - `inPlace?: boolean`: Lets the letters go only up and down, for a text in a room that keeps its width.
  - `variants?: readonly string[]`: All texts that may stand here. The widest sets the width, so that nothing beside it moves.
  - `align?: "start" | "center" | "end"`: Where a shorter text stands in the room that `variants` keep.

## Types

- `SeenText`: `{ cut: boolean; passage: Passage; color: string; weight: string; left: number; top: number; scale: number; width: number; height: number }`

## Sample

```tsx
import { TextMorph } from "./text-morph";

<TextMorph text={replies[reply % replies.length] ?? ""} />;
```
