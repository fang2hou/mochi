# text-morph

Animates in-place changes to short text, numbers, titles, or commands: shared characters stay put, changed ones crossfade, and trailing content moves smoothly. Pass `variants` to keep the width of the longest option so neighboring elements do not shift.

Not for: larger blocks (`content-transition`), streaming text, or live timers (`elapsed-time`).

```sh
npx @fang2hou/mochi@latest add text-morph
```

Files: `text-morph.tsx`, `text-morph.css`. Comes with: `letter-transition`, `part`.

## Components

- `TextMorph`: plus the props of `<span>` and `render`
  - `text: string`: The displayed string; on change, shared characters stay in place while differing ones crossfade.
  - `sharedRef?: RefObject<SeenText | null>`: A shared ref across mounted locations (such as a row morphing into a button) so characters animate between them.
  - `inPlace?: boolean`: Animates characters vertically only. Use it inside fixed-width containers.
  - `variants?: readonly string[]`: All candidate strings that may appear here, reserving the widest width so surrounding content never shifts.
  - `align?: "start" | "center" | "end"`: Horizontal alignment of shorter strings within the width reserved by `variants`.

## Types

- `SeenText`: `{ cut: boolean; passage: Passage; color: string; weight: string; left: number; top: number; scale: number; width: number; height: number }`

## Sample

```tsx
import { TextMorph } from "./text-morph";

<TextMorph text={replies[reply % replies.length] ?? ""} />;
```
