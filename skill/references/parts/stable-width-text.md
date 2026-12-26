# stable-width-text

A text that changes in place among a known few, at the width of the longest. Its letters pass as in `text-morph`.

Not for: a free text or a figure (`text-morph`).

```sh
npx shadcn@latest add fang2hou/mochi/stable-width-text
```

Files: `stable-width-text.tsx`, `stable-width-text.css`. Comes with: `part`, `text-morph`.

## Components

- `StableWidthText`: `current: string`, `variants: readonly string[]`, `align?: "start" | "center" | "end"`, `sharedRef?: TextMorphProps["sharedRef"]`; plus the props of `<span>`

## Types

- `TextMorphProps`: `{ text: string; sharedRef?: RefObject<SeenText | null> }`

## Sample

```tsx
import { StableWidthText } from "./stable-width-text";

<StableWidthText
  current={running ? "Pause" : "Resume recording"}
  variants={["Pause", "Resume recording"]}
  align="center"
/>;
```
