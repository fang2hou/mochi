# read-aloud

Last control in `MessageActions` to read a reply aloud, pause, resume, and stop; the app provides the voice.

Not for: live voice chat (`voice-conversation`) or a general audio player.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/read-aloud
```

Files: `read-aloud.tsx`, `read-aloud.css`. Comes with: `announcement`, `button`, `icon`, `part`, `presence`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ReadAloud`: `state: Reading`, `onStateChange: (state: Reading) => void`, `disabled?: boolean`, `readLabel?: string`, `pauseLabel?: string`, `resumeLabel?: string`, `stopLabel?: string`; plus the props of `<span>`

## Types

- `Reading`: `"stopped" | "playing" | "paused"`

## Sample

```tsx
import { ReadAloud } from "./read-aloud";

<ReadAloud state="stopped" onStateChange={() => undefined} disabled />;
```
