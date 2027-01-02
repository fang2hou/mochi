# voice-avatar

Standalone mochi avatar from `voice-conversation` at any size, rendered flat in two colors: white while listening or thinking, and glossy theme accent while speaking (honey in ink and gold).

Not for: a user avatar (`avatar`) or inline loading indicator (`spinner`).

```sh
npx @fang2hou/mochi@latest add voice-avatar
```

Files: `voice-avatar.tsx`, `voice-avatar.css`. Comes with: `glide`, `part`, `rest-unseen`, `soft-shape`, `voice-look`, `voice-motion`.

## Components

- `VoiceAvatar`: plus the props of `<div>`
  - `state: VoiceState`: The agent's current voice activity: `connecting`, `listening`, `thinking`, or `speaking`.
  - `level?: Loudness`: Voice loudness from 0 to 1 (tracking the user while listening and itself while speaking) or a function sampled every frame.
  - `muted?: boolean`: Closes the avatar's eyes to show it is muted and not listening until it speaks again.
  - `paused?: boolean`: Freezes the animation as a static preview, such as inside a voice picker.
  - `size?: number`: Width in pixels. Defaults to `--face-size`.

## Types

- `VoiceState`: `"connecting" | "listening" | "thinking" | "speaking"`
- `Loudness`: `number | (() => number)`

## Sample

```tsx
import { VoiceAvatar } from "./voice-avatar";

<VoiceAvatar state="listening" size={96} style={{ margin: "20px 28px" }} />;
```
