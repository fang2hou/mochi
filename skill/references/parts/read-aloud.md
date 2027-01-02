# read-aloud

Last control in `MessageActions` to read a reply aloud, pause, resume, and stop; the app provides the voice. It keeps room for the stop button from the start; set `centered` where it stands alone.

Not for: live voice chat (`voice-conversation`) or a general audio player.

```sh
npx @fang2hou/mochi@latest add read-aloud
```

Files: `read-aloud.tsx`, `read-aloud.css`. Comes with: `announcement`, `button`, `icon`, `part`, `presence`, `rest-unseen`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ReadAloud`: plus the props of `<span>`
  - `state: Reading`: Where the voice is: `stopped`, `playing` or `paused`.
  - `onStateChange: (state: Reading) => void`: Called with the state that is asked for; the app starts, pauses or stops the voice.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `centered?: boolean`: Puts what is seen in the middle of its room, for one that stands alone.
  - `readLabel?: string`: Your own words for the button that reads aloud.
  - `pauseLabel?: string`: Your own words for the button that pauses.
  - `resumeLabel?: string`: Your own words for the button that goes on.
  - `stopLabel?: string`: Your own words for the button that stops.

## Types

- `Reading`: `"stopped" | "playing" | "paused"`

## Sample

```tsx
import { ReadAloud } from "./read-aloud";

<ReadAloud state="stopped" onStateChange={() => undefined} disabled />;
```
