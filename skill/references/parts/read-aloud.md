# read-aloud

Last control in `MessageActions` to read a reply aloud, pause, resume, and stop; the app provides the voice. It keeps room for the stop button from the start; set `centered` where it stands alone.

Not for: live voice chat (`voice-conversation`) or a general audio player.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz read-aloud
```

Files: `read-aloud.tsx`, `read-aloud.css`. Comes with: `announcement`, `button`, `icon`, `part`, `presence`, `rest-unseen`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ReadAloud`: `state: Reading`, `onStateChange: (state: Reading) => void`, `disabled?: boolean`, `centered?: boolean`, `readLabel?: string`, `pauseLabel?: string`, `resumeLabel?: string`, `stopLabel?: string`; plus the props of `<span>`
  - `centered`: For one that stands alone: what is seen is in the middle of its room, at rest the one button, then the pair.

## Types

- `Reading`: `"stopped" | "playing" | "paused"`

## Sample

```tsx
import { ReadAloud } from "./read-aloud";

<ReadAloud state="stopped" onStateChange={() => undefined} disabled />;
```
