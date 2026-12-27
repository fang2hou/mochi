# notice

Persistent inline callout for a page or section.

Not for: alerts (`toast`), or recoverable errors (`error-banner`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/notice
```

Files: `notice.tsx`, `notice.css`. Comes with: `agent-icons`, `icon`, `part`, `surface`. npm: `lucide-react@^1.91.0`.

## Components

- `Notice`: `tone?: NoticeTone`, `icon?: LucideIcon | null`, `title?: ReactNode`, `actions?: ReactNode`; plus the props of `<div>` and `render`
  - `icon`: `null` draws none.
  - `actions`: Compact buttons. They go below the text when they would leave it too little room.

## Types

- `NoticeTone`: `"neutral" | "accent" | "ai" | "success" | "warning" | "danger"`

## Sample

```tsx
import { Notice } from "./notice";

<Notice style={{ width: 640 }}>This document is read-only</Notice>;
```
