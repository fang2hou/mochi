# text-morph

A short text, a figure, a title or a command that changes in its place: the letters both have stay as they are, the others pass each other, and what follows glides along.

Not for: a label among a known few that must keep its width (`stable-width-text`), larger content (`content-transition`), text that is being written, a clock that ticks (`elapsed-time`).

```sh
npx shadcn@latest add fang2hou/mochi/text-morph
```

Files: `text-morph.tsx`, `text-morph.css`. Comes with: `letter-transition`, `part`.

## Components

- `TextMorph`: `text: string`, `sharedRef?: RefObject<SeenText | null>`; plus the props of `<span>` and `render`
  - `sharedRef`: One ref for all the places a text may move between, such as a row that turns into a button: its letters go on there.

## Types

- `SeenText`: `{ cut: boolean; passage: Passage; color: string; weight: string; left: number; top: number; width: number; height: number }`

## Sample

```tsx
import { TextMorph } from "./text-morph";

<TextMorph text={replies[reply % replies.length] ?? ""} />;
```
