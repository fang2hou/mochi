# stable-width-text

Morphs between a known set of strings at the widest label’s width, using `text-morph` character transitions.

Not for: dynamic text or numbers (`text-morph`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz stable-width-text
```

Files: `stable-width-text.tsx`, `stable-width-text.css`. Comes with: `part`, `text-morph`.

## Components

- `StableWidthText`: `current: string`, `variants: readonly string[]`, `align?: "start" | "center" | "end"`, `sharedRef?: TextMorphProps["sharedRef"]`; plus the props of `<span>`

## Types

- `TextMorphProps`: `{ text: string; sharedRef?: RefObject<SeenText | null>; inPlace?: boolean }`

## Sample

```tsx
import { StableWidthText } from "./stable-width-text";

<StableWidthText
  current={running ? "Pause" : "Resume recording"}
  variants={["Pause", "Resume recording"]}
  align="center"
/>;
```
