# read-aloud

Last control in `MessageActions` to read a reply aloud, pause, resume, and stop; the app provides the voice. It keeps room for the stop button from the start; set `centered` where it stands alone.

Not for: live voice chat (`voice-conversation`) or a general audio player.

```sh
npx @fang2hou/mochi@latest add read-aloud
```

Files: `read-aloud.tsx`, `read-aloud.css`. Comes with: `announcement`, `button`, `icon`, `part`, `presence`, `rest-unseen`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ReadAloud`: plus the props of `<span>`
  - `state: Reading`: The playback state of the voice: `stopped`, `playing`, or `paused`.
  - `onStateChange: (state: Reading) => void`: Called with the requested playback state so the app can start, pause, or stop audio.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `centered?: boolean`: Centers the controls within their container. Use it when the component appears on its own.
  - `readLabel?: string`: Overrides the default label of the read-aloud button.
  - `pauseLabel?: string`: Overrides the default label of the pause button.
  - `resumeLabel?: string`: Overrides the default label of the resume button.
  - `stopLabel?: string`: Overrides the default label of the stop button.

## Types

- `Reading`: `"stopped" | "playing" | "paused"`

## Sample

```tsx
import { ReadAloud } from "./read-aloud";

<ReadAloud state="stopped" onStateChange={() => undefined} disabled />;
```
