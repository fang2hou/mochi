# button-pair

Two equal-weight actions that fit narrow containers.

Not for: actions in a dialog footer (`DialogFooter`).

```sh
npx @fang2hou/mochi@latest add button-pair
```

Files: `button-pair.tsx`, `button-pair.css`. Comes with: `button`, `button-pair-layout`, `glide`, `icon`. npm: `lucide-react@^1.91.0`, `motion@^14.14.0`.

## Components

- `ButtonPair`
  - `first: PairButton`: The left button, placing its icon before the label and collapsing to icon-only when space is tight.
  - `second: PairButton`: The right button, placing its icon after the label and always keeping its text visible.

## Types

- `PairButton`: `{ label: string; icon: LucideIcon; tone: ButtonTone; className?: string }`

## Sample

```tsx
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonPair } from "./button-pair";

<ButtonPair
  first={{ label: "Back to list", icon: ArrowLeft, tone: "ghost" }}
  second={{ label: "Start meeting", icon: ArrowRight, tone: "primary" }}
/>;
```
