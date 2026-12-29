# button-pair

Two equal-weight actions that fit narrow containers.

Not for: actions in a dialog footer (`DialogFooter`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz button-pair
```

Files: `button-pair.tsx`, `button-pair.css`. Comes with: `button`, `button-pair-layout`, `glide`, `icon`. npm: `lucide-react@^1.91.0`, `motion@^14.14.0`.

## Components

- `ButtonPair`: `first: PairButton`, `second: PairButton`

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
